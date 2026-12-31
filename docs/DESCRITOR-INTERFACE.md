# Descritor de interface do MCP Sem Porta Aberta

Produto do tipo MCP, lote de 31/12/2026, row 4011 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

CVE-2026-81735 (CVSS 10.0, explorada, no KEV da VulnCheck em 26/12/2026): servidores MCP UI-TARS em modo HTTP escutam em todas as interfaces sem autenticação e expõem comando e arquivo, sem correção no npm e com repositório arquivado em 09/11/2026.

Auditoria e servidor MCP seguro em stdio, sem porta aberta: detecta HTTP sem autenticação e escuta em todas as interfaces, no padrão da CVE-2026-81735, e exige loopback com credencial quando HTTP for indispensável.

## Fatos deste documento

- Campos de entrada: transporte, host, ferramentas, autenticacao, config.
- Fontes com data: cve (2026-12-30); rebinding (2026-12-28); stdio (2026-12-30).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

```json
{
  "nome": "mcp-sem-porta-aberta",
  "tipo_interface": "MCP",
  "secoes": ["cofre-topo", "formulario", "resultado", "salvos", "fontes"],
  "header_nav": "marca-centro",
  "cards": {"geometria": "cartao-cofre", "raio": "14px", "sombra": "suave", "colunas": 3},
  "tipografia": {"display": "ui-monospace, SFMono-Regular, Menlo, monospace", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "score-porta",
  "rolagem": "rolagem-secoes"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
