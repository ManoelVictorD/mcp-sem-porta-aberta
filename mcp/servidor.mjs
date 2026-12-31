#!/usr/bin/env node
// Servidor MCP em stdio, sem abrir porta de rede.
// Ferramentas somente de auditória e checklist: nenhum comando do
// sistema, nenhum acesso a arquivo, nenhuma escuta HTTP.
import { createInterface } from 'node:readline';
import { responderMcp } from '../src/lib/core.js';

const linhas = createInterface({ input: process.stdin });
linhas.on('line', (linha) => {
  if (!linha.trim()) return;
  let mensagem;
  try {
    mensagem = JSON.parse(linha);
  } catch {
    process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON invalido' } })}\n`);
    return;
  }
  if (mensagem.method && mensagem.method.startsWith('notifications/')) return;
  process.stdout.write(`${JSON.stringify(responderMcp(mensagem))}\n`);
});
