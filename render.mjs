#!/usr/bin/env node
// Render com Node nativo (sem Docker). Coloque na RAIZ do projeto.
//   Build Command:  node render.mjs build
//   Start Command:  node render.mjs
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CONFIG = path.join(ROOT, 'public/octocookie-app/bot-config.js');
process.env.PLAYWRIGHT_BROWSERS_PATH = '0'; // Chromium fica dentro de node_modules

// Substitui o bot-config.js por uma versão SEM senha.
// A senha é pedida ao dono após um clique e fica só no navegador dele.
// Para apagar a senha salva: abra a página com #trocar-senha no fim do endereço.
const SAFE_CONFIG = `(function () {
  var KEY = 'octo_owner_token';
  try { if (location.hash === '#trocar-senha') localStorage.removeItem(KEY); } catch (e) {}
  window.OCTO_BOT_CONFIG = {
    url: (typeof location !== 'undefined' && /^https?:/.test(location.origin) ? location.origin : '') + '/bot',
    get token() {
      var t = '';
      try { t = localStorage.getItem(KEY) || ''; } catch (e) {}
      if (!t && navigator.userActivation && navigator.userActivation.isActive) {
        t = (prompt('Senha do dono (OWNER_TOKEN):') || '').trim();
        if (t.length >= 24) { try { localStorage.setItem(KEY, t); } catch (e) {} }
      }
      return t;
    },
  };
})();
`;

function run(args, dir = ROOT) {
  const [cmd, ...rest] = args;
  if (spawnSync(cmd, rest, { cwd: dir, stdio: 'inherit' }).status !== 0) {
    console.error('Falhou: ' + args.join(' '));
    process.exit(1);
  }
}

if (process.argv[2] === 'build') {
  fs.writeFileSync(CONFIG, SAFE_CONFIG);
  run(['npm', 'install', '--include=dev', '--legacy-peer-deps', '--no-audit', '--no-fund']);
  run(['npm', 'run', 'build']);
  const bot = path.join(ROOT, 'bot-server');
  run(['npm', 'ci', '--no-audit', '--no-fund'], bot);
  run(['npx', 'playwright', 'install', 'chromium'], bot);
} else {
  const token = process.env.OWNER_TOKEN || '';
  // Impressão digital da senha antiga, que ficou pública: não pode ser reutilizada.
  const OLD = 'c1e73bd58690f089ea17018a1dfdffc35300325b1b3fb1865713f66ec525a3bc';
  if (token.length < 24 || crypto.createHash('sha256').update(token).digest('hex') === OLD) {
    console.error('Defina no Render um OWNER_TOKEN NOVO, com 24 caracteres ou mais.');
    process.exit(1);
  }
  if (fs.readFileSync(CONFIG, 'utf8') !== SAFE_CONFIG) {
    console.error('bot-config.js ainda não foi protegido. Use o Build Command: node render.mjs build');
    process.exit(1);
  }
  if (!process.env.DATA_DIR && !fs.existsSync('/data')) console.warn('AVISO: sem disco em /data; o cofre se perde a cada deploy.');
  await import(pathToFileURL(path.join(ROOT, 'start.mjs')).href);
}
