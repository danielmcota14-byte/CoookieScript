// Um cofre, um executor e um log POR USUÁRIO (uid do Firebase). Nada é compartilhado entre contas.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Vault } from './vault.js';

export class UserBots {
  constructor({ dataDir, newRunner, maxBots = 3, log = () => {} }) {
    Object.assign(this, { dir: path.join(dataDir, 'users'), newRunner, maxBots, log });
    this.map = new Map();
    fs.mkdirSync(this.dir, { recursive: true, mode: 0o700 });
  }
  /** id = hash do uid: nunca vira caminho vindo de fora. */
  static id(uid) { return crypto.createHash('sha256').update(String(uid)).digest('hex'); }
  get(uid) { return this.byId(UserBots.id(uid)); }
  byId(id) {
    let u = this.map.get(id);
    if (!u) {
      const dir = path.join(this.dir, id), logs = [];
      const log = (m) => { const l = `${new Date().toISOString()} ${m}`; logs.unshift(l); if (logs.length > 100) logs.pop(); console.log(`[${id.slice(0, 8)}] ${l}`); };
      const vault = new Vault(dir);
      u = { id, vault, logs, log, runner: this.newRunner(dir, log), busy: false };
      this.map.set(id, u);
    }
    return u;
  }
  all() { return [...this.map.values()]; }
  /** Bots ligados ou ligando agora (cada um abre um Chromium). */
  active() { return this.all().filter((u) => u.busy || u.runner.armed()).length; }
  stored() { return fs.readdirSync(this.dir).filter((n) => /^[0-9a-f]{64}$/.test(n)); }

  /** Religa, depois de um reinício do servidor, só quem marcou "reiniciar sozinho". */
  async rearmAll(masterKey) {
    for (const id of this.stored()) {
      const u = this.byId(id);
      const k = await u.vault.loadRearm(masterKey);
      if (!k || !u.vault.paired()) continue;
      if (this.active() >= this.maxBots) { u.log('Limite de bots atingido: não religado.'); continue; }
      try { const { pk } = await u.vault.open(k); await u.runner.start(pk, u.vault.loadConfig() || {}); u.log('Bot religado automaticamente após reinício.'); }
      catch (e) { u.log('Falha ao religar sozinho: ' + e.message); }
    }
  }
  async stopAll() { await Promise.all(this.all().map((u) => u.runner.stop().catch(() => {}))); }
}
