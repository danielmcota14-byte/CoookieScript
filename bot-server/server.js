/**
 * OctoCookie Bot 24/7 — servidor (Render/VPS).
 * Abre o octocookie.html num Chromium sem tela e o deixa operando on-chain sozinho, com a carteira dedicada do usuário.
 *
 *   POST /247/hello   → chave pública ECDH de uso único (Diffie-Hellman)
 *   POST /247/pair    → recebe a chave da carteira cifrada, cria o cofre e DEVOLVE a chave AES-256 (K) ao usuário
 *   POST /247/arm     → recebe K (cifrada), abre o cofre só na memória e liga o bot
 *   POST /247/disarm  → para o bot e apaga a chave da memória
 *   POST /247/wipe    → disarm + apaga o cofre
 *   GET  /247/status  → estado completo (com token)
 * Todas as rotas /247 exigem  Authorization: Bearer <ID token do Firebase>.
 * Cada usuário (uid) tem o próprio cofre, bot e log.
 */
import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ethers } from 'ethers';
import { newHello, openRequest, normalizePk, Vault } from './vault.js';
import { Runner } from './runner.js';
import { UserBots } from './users.js';
import { createFirebaseVerifier, isAdmin, parseList, AuthError } from './firebase-auth.js';
import { loadTokenConfig } from './token/config.js';
import { ChainService } from './token/chain.js';
import { TokenStore } from './token/store.js';
import { createTokenRouters } from './token/router.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const FIELD_IDS = new Set(['networkSelect', 'tradePairSelect', 'stakePct', 'slPct', 'tpPct', 'maxTradesInput', 'securityLevel', 'riskLevel', 'usarLimDia']);

// Estratégia ÚNICA do automático 24/7, travada: perfil "30% fixo"
// (perfis.js id "testado") — Só Holograma, tendência, barra 30, filtro
// off, stop móvel. paramsBarra(100): exposição 100%, stop 8%, limiar
// 3.5%, janela 30 velas de 8h. O servidor IGNORA qualquer perfil (hg)
// enviado pelo cliente e qualquer par que não seja ETH_USDT: o automático
// nunca herda o par nem o perfil do manual.
export const ESTRATEGIA_247 = Object.freeze({ trader: 'holograma', modo: 'tendencia', barra: 100, filtro: 'off', filtroN: 3, stopVivo: true, auto: false });
function estrategia247() { return { ...ESTRATEGIA_247 }; }

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const sameToken = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

// SERVER_MASTER_KEY tem de ser base64 de 32 bytes (ex.: `openssl rand -base64 32`).
// Uma chave ausente, vazia ou com outro tamanho deixa "reiniciar sozinho"
// indisponível — o servidor nunca inventa uma chave sozinho, para não
// escrever no disco uma K que depois não conseguiria decifrar noutro boot.
export function isValidMasterKey(v) {
  if (typeof v !== 'string' || !v.trim()) return false;
  try { return Buffer.from(v.trim(), 'base64').length === 32; } catch { return false; }
}

function cleanFields(f) {
  const out = {};
  for (const [k, v] of Object.entries(f && typeof f === 'object' ? f : {})) {
    if (!FIELD_IDS.has(k)) continue;
    if (typeof v === 'boolean' || typeof v === 'number') out[k] = v; else if (typeof v === 'string' && v.length <= 40) out[k] = v;
  }
  return out;
}
export const DEFAULT_ADMIN_EMAIL = 'danimcota@gmail.com'; // login único do painel /adm (troque com ADMIN_EMAILS no servidor)
export const FEE_MSG_HEAD = 'OctoCookie — destino da taxa de serviço (2%)';
const ADSTERRA_BASE = 'https://api3.adsterratools.com/publisher';

export function createApp({ vault, users = null, masterKey, adminToken = '', adminUids = [], adminEmails = [], verifyIdToken = null, adsterraToken = '', fetchFn = fetch, origins = '*', logs = [], now = () => Date.now(), token = null }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: origins === '*' ? true : origins.split(',').map((s) => s.trim()), allowedHeaders: ['Content-Type', 'Authorization'] }));
  app.use(express.json({ limit: '64kb' }));

  // Só uma chave mestra válida habilita "reiniciar sozinho". O valor em si
  // nunca sai do servidor: o status expõe apenas este booleano, para o
  // site poder desativar o checkbox antes de o usuário tentar ligar o bot.
  const masterKeyValid = isValidMasterKey(masterKey);
  const effectiveMasterKey = masterKeyValid ? String(masterKey).trim() : '';

  // Público: só o agregado. Nada de endereço, saldo ou erro de um usuário.
  const publicStatus = () => { const r = (users?.all() || []).map((u) => u.runner); return { ok: true, status: 'ok', running: r.some((x) => x.armed() && !!x.snap?.running), armed: r.some((x) => x.armed()), symbol: 'ETHUSDT', price: r.find((x) => x.snap?.price)?.snap.price || null, lastError: null, reiniciaSozinhoDisponivel: masterKeyValid }; };
  app.get('/', (_q, r) => r.json(publicStatus()));
  app.get('/health', (_q, r) => r.json({ ok: true }));
  app.get('/status', (_q, r) => r.json(publicStatus()));

  // Destino da taxa de serviço: leitura pública (o site consulta ao abrir). Quem ESCREVE é só o admin (/adm).
  app.get('/fee-recipient', (_q, r) => { const f = vault.feeRecipient(); r.set('Cache-Control', 'no-store'); r.json({ recipient: f?.recipient || null, updatedAt: f?.updatedAt || null }); });

  // ---- Token OctoCookie (pagamentos premium, recompensas): /token/* (usuário) e /adm/token/* (admin) ----
  const tokenRouters = token ? createTokenRouters({ ...token, verifyIdToken, now }) : null;
  if (tokenRouters) app.use('/token', tokenRouters.pub);

  // ---- /adm: login do Firebase (ID token) de um admin da lista ADMIN_UIDS/ADMIN_EMAILS; ADMIN_TOKEN é opcional (diferente do OWNER_TOKEN, que o site publica) ----
  const admHits = new Map(), temToken = adminToken && adminToken.length >= 24, temFirebase = !!verifyIdToken && (adminUids.length + adminEmails.length) > 0;
  app.use('/adm', async (req, res, next) => {
    if (!temToken && !temFirebase) return res.status(503).json({ erro: 'Painel adm desativado: defina FIREBASE_PROJECT_ID + ADMIN_UIDS (ou ADMIN_EMAILS) no servidor.' });
    const ip = req.ip, t = now(), arr = (admHits.get(ip) || []).filter((x) => t - x < 60_000); arr.push(t); admHits.set(ip, arr);
    if (arr.length > 40) return res.status(429).json({ erro: 'Muitas requisições. Aguarde um minuto.' });
    const h = req.headers.authorization || '', tok = h.startsWith('Bearer ') ? h.slice(7) : '';
    res.set('Cache-Control', 'no-store');
    if (tok.split('.').length === 3) { // ID token do Firebase
      if (!temFirebase) return res.status(401).json({ erro: 'Login do Firebase não está habilitado neste servidor.' });
      try {
        const u = await verifyIdToken(tok);
        if (!isAdmin(u, { uids: adminUids, emails: adminEmails })) {
          if (u.email && adminEmails.includes(u.email) && !u.emailVerified) return res.status(403).json({ erro: 'Seu e-mail ainda não foi verificado no Firebase. Entre com o Google ou verifique o e-mail da conta.', uid: u.uid, email: u.email });
          return res.status(403).json({ erro: 'Esta conta não é administradora.', uid: u.uid, email: u.email });
        }
        req.admin = { uid: u.uid, email: u.email }; return next();
      } catch (e) { return res.status(e instanceof AuthError ? e.status : 401).json({ erro: e.message || 'Token inválido.' }); }
    }
    if (temToken && tok && sameToken(tok, adminToken)) { req.admin = { uid: 'token', email: null }; return next(); }
    return res.status(401).json({ erro: 'Faça login com a conta de administrador.' });
  });
  const wrapA = (fn) => async (req, res) => { try { await fn(req, res); } catch (e) { res.status(400).json({ erro: e.message || 'erro' }); } };

  if (tokenRouters) app.use('/adm/token', tokenRouters.adm); // depois do middleware /adm: só admin entra
  app.get('/adm/ping', (req, r) => r.json({ ok: true, admin: req.admin, adsterra: !!adsterraToken, destinoTaxa: vault.feeRecipient()?.recipient || null }));

  // Define a carteira que recebe os 2%. Exige assinatura DA PRÓPRIA carteira (prova que você controla o endereço, evita erro de digitação).
  app.post('/adm/fee-recipient', wrapA(async (req, res) => {
    const { recipient, message, signature } = req.body || {};
    if (!ethers.isAddress(recipient)) throw new Error('Endereço inválido.');
    const addr = ethers.getAddress(recipient);
    const m = String(message || '').split('\n');
    if (m[0] !== FEE_MSG_HEAD || m[1] !== 'Carteira: ' + addr || !/^Emitido em: /.test(m[2] || '')) throw new Error('Mensagem assinada fora do formato esperado.');
    const quando = Date.parse(m[2].slice('Emitido em: '.length));
    if (!(Math.abs(now() - quando) <= 10 * 60_000)) throw new Error('Assinatura expirada (10 min). Assine de novo.');
    let quem; try { quem = ethers.verifyMessage(message, signature); } catch { throw new Error('Assinatura inválida.'); }
    if (quem !== addr) throw new Error('A assinatura não é desta carteira.');
    vault.setFeeRecipient({ recipient: addr, updatedAt: new Date(now()).toISOString(), signature });
    res.json({ ok: true, recipient: addr });
  }));

  // Estatísticas do Adsterra pelo servidor: o token fica em ADSTERRA_TOKEN (variável do Render), nunca no navegador.
  app.get('/adm/adsterra', wrapA(async (req, res) => {
    if (!adsterraToken) throw new Error('Servidor sem ADSTERRA_TOKEN.');
    const { endpoint = 'stats', start_date, finish_date, group_by = 'date', domain, placement } = req.query;
    let url;
    if (endpoint === 'domains') url = `${ADSTERRA_BASE}/domains.json`;
    else if (endpoint === 'placements') { if (!/^\d+$/.test(String(domain))) throw new Error('domain inválido.'); url = `${ADSTERRA_BASE}/domain/${domain}/placements.json`; }
    else if (endpoint === 'stats') {
      const ok = (d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d));
      if (!ok(start_date) || !ok(finish_date)) throw new Error('Datas devem ser AAAA-MM-DD.');
      if (!['date', 'placement', 'domain', 'country'].includes(group_by)) throw new Error('group_by inválido.');
      const q = new URLSearchParams({ start_date, finish_date }); q.append('group_by[]', group_by);
      if (domain !== undefined) { if (!/^\d+$/.test(String(domain))) throw new Error('domain inválido.'); q.set('domain', domain); }
      if (placement !== undefined) { if (!/^\d+$/.test(String(placement))) throw new Error('placement inválido.'); q.set('placement', placement); }
      url = `${ADSTERRA_BASE}/stats.json?${q}`;
    } else throw new Error('endpoint inválido.');
    const r = await fetchFn(url, { headers: { Accept: 'application/json', 'X-API-Key': adsterraToken }, signal: AbortSignal.timeout(15000) });
    const txt = await r.text(); let j; try { j = JSON.parse(txt); } catch { j = { bruto: txt.slice(0, 500) }; }
    res.status(r.ok ? 200 : 502).json(r.ok ? j : { erro: 'Adsterra respondeu HTTP ' + r.status, detalhe: j });
  }));

  // ---- /247: login do site (ID token do Firebase) + limite de tentativas por IP ----
  const hits = new Map();
  app.use('/247', async (req, res, next) => {
    if (!users || !verifyIdToken) return res.status(503).json({ erro: 'Modo 24/7 desativado: defina FIREBASE_PROJECT_ID no servidor.' });
    const ip = req.ip, t = now(), arr = (hits.get(ip) || []).filter((x) => t - x < 60_000);
    arr.push(t); hits.set(ip, arr);
    if (arr.length > 60) return res.status(429).json({ erro: 'Muitas requisições. Aguarde um minuto.' });
    res.set('Cache-Control', 'no-store');
    const h = req.headers.authorization || '';
    if (!h.startsWith('Bearer ')) return res.status(401).json({ erro: 'Entre na sua conta.' });
    try {
      const account = await verifyIdToken(h.slice(7));
      if (!account.email) return res.status(403).json({ erro: 'Entre com uma conta de e-mail ou Google.' });
      req.bot = users.get(account.uid);
      next();
    } catch (e) { res.status(e instanceof AuthError ? e.status : 401).json({ erro: e.message || 'Login inválido.' }); }
  });

  const wrap = (fn) => async (req, res) => { try { await fn(req, res); } catch (e) { res.status(400).json({ erro: e.message || 'erro' }); } };
  // Uma operação por vez para cada usuário (evita ligar duas vezes ou trocar a carteira no meio).
  const exclusive = (fn) => wrap(async (req, res) => {
    const u = req.bot;
    if (u.busy) throw new Error('Aguarde a operação anterior terminar.');
    const full = !u.runner.armed() && users.active() >= users.maxBots;
    u.busy = true;
    try { await fn(req, res, u, full); } finally { u.busy = false; }
  });

  app.post('/247/hello', wrap(async (_q, res) => res.json(await newHello())));

  app.post('/247/pair', exclusive(async (req, res, u) => {
    if (u.runner.armed()) throw new Error('Bot ligado: pare o 24/7 antes de trocar a carteira.');
    const { payload, reply } = await openRequest(req.body);
    const { pk, addr } = normalizePk(payload.pk);
    const k = await u.vault.create(pk, addr); // K aleatória; o servidor NÃO a guarda
    res.json(await reply({ addr, k }));
  }));

  app.post('/247/arm', exclusive(async (req, res, u, full) => {
    if (full) throw new Error('O servidor está no limite de bots ligados. Tente mais tarde.');
    const { payload, reply } = await openRequest(req.body);
    const { pk, addr } = await u.vault.open(payload.k);
    const fields = cleanFields(payload.fields);
    fields.tradePairSelect = 'ETH_USDT'; // automático: só ETH/USDT — ignora o par do manual
    const cfg = { fields, hg: estrategia247(), fee: false }; // hg do cliente é ignorado: estratégia travada
    if (payload.autoRearm === true) {
      if (!masterKeyValid) throw new Error('Este servidor não tem SERVER_MASTER_KEY válida: "reiniciar sozinho" indisponível. Configure SERVER_MASTER_KEY com `openssl rand -base64 32`, reinicie o serviço, ou desmarque a opção.');
      await u.vault.saveRearm(payload.k, effectiveMasterKey);
    } else u.vault.clearRearm();
    u.vault.saveConfig(cfg);
    await u.runner.start(pk, cfg);
    res.json(await reply({ addr, armado: true }));
  }));

  app.post('/247/disarm', exclusive(async (_q, res, u) => { await u.runner.stop(); u.vault.clearRearm(); res.json({ ok: true }); }));
  app.post('/247/wipe', exclusive(async (_q, res, u) => { await u.runner.stop(); u.vault.wipe(); res.json({ ok: true }); }));

  app.get('/247/status', wrap(async (req, res) => {
    const u = req.bot, s = u.runner.snap || {};
    res.json({ pareado: u.vault.paired(), endereco: u.vault.address(), armado: u.runner.armed(), rodando: !!s.running, preco: s.price || null, saldo: s.balance ?? null,
      ordensHoje: s.trades ?? 0, pnlDia: s.pnlDia ?? 0, ultimoErro: u.runner.lastError || null, reiniciaSozinho: !!u.vault.read(u.vault.rearmFile), reiniciaSozinhoDisponivel: masterKeyValid, logs: u.logs.slice(0, 40) });
  }));

  return app;
}

async function main() {
  const dataDir = process.env.DATA_DIR || path.join(here, 'data');
  const appDir = process.env.APP_DIR || path.join(here, '../public/octocookie-app');
  const logs = [];
  const log = (m) => { const l = `${new Date().toISOString()} ${m}`; logs.unshift(l); if (logs.length > 200) logs.pop(); console.log(l); };
  const rpc = {}; if (process.env.RPC_URL_ETHEREUM) rpc.ethereum = process.env.RPC_URL_ETHEREUM;
  const vault = new Vault(dataDir);
  const feeSource = () => vault.feeRecipient()?.recipient || null; // destino da taxa: global, definido no /adm
  const users = new UserBots({ dataDir, log, maxBots: Number(process.env.MAX_BOTS) || 3, newRunner: (dir, userLog) => new Runner({ appDir, dataDir: dir, appPort: 0, rpc, log: userLog, feeSource }) });
  const masterKey = process.env.SERVER_MASTER_KEY || '';
  // Validação no boot (fail-fast no log, não no arranque): sem chave válida o
  // bot continua a funcionar normalmente, só "reiniciar sozinho" fica
  // indisponível — e o site passa a saber disso pelo /status e /247/status.
  if (!masterKey) log('AVISO: SERVER_MASTER_KEY ausente: "reiniciar sozinho" indisponível. Configure-a no Render com `openssl rand -base64 32` e reinicie o serviço para ativar o recurso.');
  else if (!isValidMasterKey(masterKey)) log('AVISO: SERVER_MASTER_KEY inválida (precisa ser base64 de 32 bytes, ex.: `openssl rand -base64 32`): "reiniciar sozinho" indisponível. Corrija o valor no Render e reinicie o serviço.');
  else log('SERVER_MASTER_KEY configurada: "reiniciar sozinho" disponível.');
  const tokenCfg = loadTokenConfig(process.env), tokenChain = new ChainService(tokenCfg), tokenStore = new TokenStore(dataDir);
  tokenChain.inspect().then((i) => log(i.ready ? `Token verificado: ${i.info.symbol} (${i.info.decimals} casas) em ${tokenCfg.contract}.` : 'Token DESABILITADO: ' + i.issues.join(' | ')));
  const app = createApp({ token: { cfg: tokenCfg, chain: tokenChain, store: tokenStore }, vault, users, masterKey, adminToken: process.env.ADMIN_TOKEN || '', adminUids: parseList(process.env.ADMIN_UIDS), adminEmails: parseList(process.env.ADMIN_EMAILS || DEFAULT_ADMIN_EMAIL).map((e) => e.toLowerCase()), verifyIdToken: createFirebaseVerifier({ projectId: process.env.FIREBASE_PROJECT_ID || 'octo-10d4f' }), adsterraToken: process.env.ADSTERRA_TOKEN || '', origins: process.env.ALLOWED_ORIGINS || '*', logs });
  const port = process.env.PORT || 3000;
  app.listen(port, () => log(`Servidor 24/7 na porta ${port}. Usuários com dados: ${users.stored().length}. Máximo de bots ligados: ${users.maxBots}.`));
  log('Painel /adm.html: login único ' + (process.env.ADMIN_EMAILS || DEFAULT_ADMIN_EMAIL) + (process.env.ADMIN_UIDS ? ' + UIDs configurados' : '') + '.');

  await users.rearmAll(masterKey); // só quem optou por "reiniciar sozinho"

  const bye = async (s) => { log(s + ': parando o bot...'); await users.stopAll(); process.exit(0); };
  process.on('SIGINT', () => bye('SIGINT')); process.on('SIGTERM', () => bye('SIGTERM'));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error(e); process.exit(1); });
