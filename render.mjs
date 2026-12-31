#!/usr/bin/env node
// Render com Node nativo (sem Docker). Coloque na RAIZ do projeto.
//   Build Command:  node render.mjs build
//   Start Command:  node render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
process.env.PLAYWRIGHT_BROWSERS_PATH = '0'; // Chromium fica dentro de node_modules

function run(args, dir = ROOT) {
  const [cmd, ...rest] = args;
  if (spawnSync(cmd, rest, { cwd: dir, stdio: 'inherit' }).status !== 0) {
    console.error('Falhou: ' + args.join(' '));
    process.exit(1);
  }
}

if (process.argv[2] === 'build') {
  run(['npm', 'install', '--include=dev', '--legacy-peer-deps', '--no-audit', '--no-fund']);
  run(['npm', 'run', 'build']);
  const bot = path.join(ROOT, 'bot-server');
  run(['npm', 'ci', '--no-audit', '--no-fund'], bot);
  run(['npx', 'playwright', 'install', 'chromium'], bot);
  // IA (Python): instala dentro do projeto para ir junto no deploy
  const ia = path.join(ROOT, 'jetruge assistente');
  run(['python3', '-m', 'pip', 'install', '-r', 'requirements.txt', '--target', '.deps'], ia);
} else {
  if (!process.env.DATA_DIR && !fs.existsSync('/data')) console.warn('AVISO: sem disco em /data; o cofre se perde a cada deploy.');
  await import(pathToFileURL(path.join(ROOT, 'start.mjs')).href);
}
