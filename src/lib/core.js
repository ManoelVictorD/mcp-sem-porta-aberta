
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!['stdio', 'http'].includes(e.transporte)) erros.push('Informe o transporte: stdio ou HTTP.');
  if (!['comandos', 'arquivos', 'leitura'].includes(e.ferramentas)) erros.push('Informe o tipo de ferramenta exposta.');
  if (e.transporte === 'http' && !e.host) erros.push('Informe o endereço de escuta no modo HTTP.');
  return erros;
}
export function hostExposto(host) {
  const h = String(host || '').trim().toLowerCase();
  return ['::', '0.0.0.0', '*', ''].includes(h);
}
export function hostLoopback(host) {
  const h = String(host || '').trim().toLowerCase();
  return ['127.0.0.1', 'localhost', '::1'].includes(h);
}
export function analisarConfig(texto) {
  const t = texto || '';
  return {
    temAgentInfra: t.includes('@agent-infra/mcp-server-') || t.includes('mcp-http-server'),
    temPorta: /--port/.test(t),
    temHost: /--host/.test(t),
    hostAberto: /--host[= ]+(::|0\.0\.0\.0)/.test(t),
    versaoAntiga: /1\.2\.(?:[0-9]|1[0-9]|2[0-9])\b/.test(t) && !/1\.2\.30|1\.2\.5/.test(t),
    tamanho: t.length,
  };
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const config = analisarConfig(e.config || '');
  const http = e.transporte === 'http';
  const exposto = http && hostExposto(e.host);
  const loopback = http && hostLoopback(e.host);
  let pontos = 0;
  if (exposto) pontos += 55;
  else if (http && !loopback) pontos += 35;
  else if (loopback) pontos += 10;
  if (http && !e.autenticacao) pontos += 25;
  if (e.ferramentas === 'comandos') pontos += 20;
  else if (e.ferramentas === 'arquivos') pontos += 12;
  if (config.temAgentInfra) pontos += 15;
  if (config.temPorta && !config.temHost) pontos += 15;
  pontos = limitar(pontos, 0, 100);
  const critico = pontos >= 70;
  const r = resultadoBase(critico ? 'grave' : pontos >= 35 ? 'atencao' : 'ok',
    critico ? 'Porta aberta sem autenticação' : http ? 'HTTP exige trava' : 'Stdio sem porta',
    critico ? 'PORTA ABERTA: FECHAR AGORA' : http ? 'HTTP SO COM LOOPBACK E AUTENTICACAO' : 'SEM PORTA ABERTA',
    http
      ? `Servidor MCP em HTTP escutando em ${e.host}, ferramentas de ${e.ferramentas}, autenticação ${e.autenticacao ? 'ligada' : 'desligada'}. Foi assim que a CVE-2026-81735, CVSS 10.0 e explorada, expos comando e arquivo sem credencial: escuta em todas as interfaces e autenticação opcional.`
      : 'Transporte stdio não abre porta de rede: o cliente fala com o processo local por entrada e saída padrao. E a rota recomendada para servidor MCP local com ferramenta poderosa.');
  r.metricas = [
    { rotulo: 'Exposição', valor: `${pontos}/100`, contexto: critico ? 'faixa crítica' : pontos >= 35 ? 'faixa de atenção' : 'faixa baixa' },
    { rotulo: 'Transporte', valor: e.transporte, contexto: http ? `host ${e.host}` : 'sem porta de rede' },
    { rotulo: 'Autenticação', valor: http ? (e.autenticacao ? 'Ligada' : 'Desligada') : 'Não se aplica', contexto: 'HTTP sem autenticação e o erro da CVE' },
    { rotulo: 'Ferramentas', valor: e.ferramentas, contexto: e.ferramentas === 'comandos' ? 'executa comando: risco máximo' : 'risco conforme o acesso' },
    { rotulo: 'Config colada', valor: config.tamanho ? `${config.tamanho} caracteres` : 'não colada', contexto: config.temAgentInfra ? 'cita pacote UI-TARS' : 'sem pacote UI-TARS citado' },
  ];
  if (exposto) r.sinais.push(sinal('grave', 'Escuta em todas as interfaces', 'Endereco de escuta aberto significa qualquer máquina que alcança a porta pode chamar a ferramenta. Com comando e sem autenticacao, isso e execução remota sem login.', 'cve'));
  if (http && !e.autenticacao) r.sinais.push(sinal('grave', 'HTTP sem autenticação', 'Autenticação opcional que ninguém liga e o mesmo que não ter autenticacao. Exija credencial, valide a origem e recuse subir sem ela.', 'cve'));
  if (loopback) r.sinais.push(sinal('atencao', 'Loopback reduz, não zera', 'Escutar so em 127.0.0.1 tira a rede do caminho, mas página maliciosa pode tentar rebinding de DNS contra servidor local. Valide o cabecalho Host e a origem.', 'rebinding'));
  if (!http) r.sinais.push(sinal('ok', 'Stdio e a rota segura local', 'Sem porta, sem escuta, sem superfície de rede. Para ferramenta de comando ou arquivo na sua máquina, prefira stdio.', 'stdio'));
  if (config.temAgentInfra) r.sinais.push(sinal('grave', 'Pacote UI-TARS na configuração', 'A configuração cita pacotes do UI-TARS. Confira a versao: a correção chegou ao npm em 30/12/2026 nas versões novas; versão antiga em HTTP deve sair do ar hoje.', 'cve'));
  if (config.temPorta && !config.temHost) r.sinais.push(sinal('atencao', 'Porta sem host explicito', 'Configuração com --port e sem --host confia no padrão do pacote. Foi o padrão aberto que causou a CVE. Declare --host 127.0.0.1 ou tire a porta.', 'cve'));
  r.listaConferencia = [
    'Procurar servidores MCP em HTTP nas configurações de todos os clientes.',
    'Trocar HTTP local por stdio sempre que a ferramenta for comando ou arquivo.',
    'Se HTTP for indispensavel: loopback, autenticação obrigatória, validação de Host e origem, e firewall.',
    'Atualizar ou remover pacotes UI-TARS antigos e conferir a versão instalada de verdade.',
    'Tratar máquina que ficou exposta como comprometida: trocar credenciais que ela podia ler.',
  ];
  r.roteiro = [
    'Hoje: derrubar servidor MCP em HTTP sem autenticacao.',
    'Trocar a configuração para stdio e reiniciar o cliente.',
    'Conferir versões instaladas e fixar as corrigidas.',
    'Ligar a auditória de configuração deste repositório na rotina semanal.',
  ];
  r.alertas = ['A análise roda no seu aparelho. Não cole segredo na configuração de exemplo: apague valores antes de colar.'];
  r.textoPronto = `Auditoria MCP: transporte ${e.transporte}, ferramentas de ${e.ferramentas}, exposição ${pontos}/100. ${critico ? 'Fechar a porta agora e migrar para stdio.' : http ? 'Manter HTTP so com loopback e autenticação obrigatoria.' : 'Stdio sem porta: manter assim.'}`;
  r.detalhe = { pontos, config, exposto, loopback };
  return fechar(r);
}
export function responderMcp(mensagem) {
  if (!mensagem || typeof mensagem !== 'object') {
    return { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Mensagem invalida' } };
  }
  const id = mensagem.id ?? null;
  if (mensagem.method === 'initialize') {
    return { jsonrpc: '2.0', id, result: { protocolVersion: '2025-06-18',
      capabilities: { tools: {} }, serverInfo: { name: 'mcp-sem-porta-aberta', version: '1.0.0' } } };
  }
  if (mensagem.method === 'tools/list') {
    return { jsonrpc: '2.0', id, result: { tools: [
      { name: 'auditar_configuracao', description: 'Audita transporte, host e autenticação de um servidor MCP sem abrir porta.',
        inputSchema: { type: 'object', properties: { transporte: { type: 'string' }, host: { type: 'string' },
          ferramentas: { type: 'string' }, autenticacao: { type: 'boolean' } }, required: ['transporte', 'ferramentas'] } },
      { name: 'checklist_porta_fechada', description: 'Lista de conferência para MCP local sem porta aberta.',
        inputSchema: { type: 'object', properties: {} } },
    ] } };
  }
  if (mensagem.method === 'tools/call') {
    const nome = mensagem.params?.name;
    const args = mensagem.params?.arguments || {};
    if (nome === 'auditar_configuracao') {
      const r = avaliar({ transporte: args.transporte || 'stdio', host: args.host || '',
        ferramentas: args.ferramentas || 'leitura', autenticacao: args.autenticacao === true, config: '' }, '2026-12-31');
      const texto = r.ok ? r.textoPronto : `Entrada invalida: ${r.erros.join(' ')}`;
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: texto }], isError: !r.ok } };
    }
    if (nome === 'checklist_porta_fechada') {
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text',
        text: 'Stdio para uso local; HTTP so em loopback com autenticação obrigatória e validação de Host; versão fixada e conferida; ferramenta de comando nunca exposta sem credencial.' }] } };
    }
    return { jsonrpc: '2.0', id, error: { code: -32602, message: 'Ferramenta desconhecida' } };
  }
  if (mensagem.method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  return { jsonrpc: '2.0', id, error: { code: -32601, message: 'Metodo não suportado' } };
}
