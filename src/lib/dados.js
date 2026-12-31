// dados.js - fatos, fontes e validade do MCP Sem Porta Aberta.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'mcp-sem-porta-aberta';
export const NOME = "MCP Sem Porta Aberta";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "transporte",
    "rotulo": "Transporte do servidor MCP",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "stdio",
        "rotulo": "Stdio, processo local sem porta"
      },
      {
        "valor": "http",
        "rotulo": "HTTP, com porta de rede"
      }
    ]
  },
  {
    "nome": "host",
    "rotulo": "Endereço de escuta no modo HTTP",
    "tipo": "texto"
  },
  {
    "nome": "ferramentas",
    "rotulo": "Ferramentas expostas",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "comandos",
        "rotulo": "Comandos do sistema"
      },
      {
        "valor": "arquivos",
        "rotulo": "Arquivos"
      },
      {
        "valor": "leitura",
        "rotulo": "Só leitura"
      }
    ]
  },
  {
    "nome": "autenticacao",
    "rotulo": "HTTP exige autenticação",
    "tipo": "checkbox"
  },
  {
    "nome": "config",
    "rotulo": "Trecho da configuração MCP, sem segredo",
    "tipo": "area",
    "max": 20000
  }
];
export const EXEMPLO = {
  "transporte": "http",
  "host": "::",
  "ferramentas": "comandos",
  "autenticacao": false,
  "config": "{\"mcpServers\":{\"commands\":{\"command\":\"npx\",\"args\":[\"-y\",\"@agent-infra/mcp-server-commands\",\"--port\",\"8080\"]}}}"
};
export const REGRAS = {
  "cve": {
    "fonte": "VulnCheck e Pluto Security (26 a 28/12/2026): CVE-2026-81735, CVSS 10.0, servidores MCP UI-TARS em HTTP escutando em todas as interfaces sem autenticação, expondo comando e arquivo; exploração registrada e entrada no KEV da VulnCheck em 26/12/2026; correção chegou ao npm em 30/12/2026",
    "dataFonte": "2026-12-30"
  },
  "rebinding": {
    "fonte": "Pluto Security (28/12/2026): mesmo servidor só em localhost pede validação de Host e origem contra rebinding de DNS",
    "dataFonte": "2026-12-28"
  },
  "stdio": {
    "fonte": "Recomendação registrada nas fontes de dezembro de 2026: rodar servidor MCP local por stdio, sem porta, ou remover o pacote; HTTP só em loopback e atrás de autenticação",
    "dataFonte": "2026-12-30"
  }
};
