# Especialistas e vereditos do MCP Sem Porta Aberta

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

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| modelcontextprotocol/typescript-sdk (MCP) | Protocolo oficial respeitado: initialize, tools/list, tools/call e ping respondidos sem abrir porta | responderMcp puro em src/lib/core.js e mcp/servidor.mjs somente stdio; docs/MCP.md |
| ChromeDevTools/chrome-devtools-mcp (MCP) | Ferramenta poderosa exige fronteira: comando e arquivo nunca expostos sem autenticação e loopback | score de exposição por transporte, host, autenticação e ferramentas em src/lib/core.js |
| apache/apisix (A108, 2026-12-31) | Porta de entrada com politica: host, autenticação e validação declarados antes de qualquer ferramenta | auditoria de configuração colada e checklist de porta fechada no resultado |
| projectdiscovery/nuclei (Cybersecurity) | Varredura por sinal nomeado com CVE e data: CVE-2026-81735 e DNS rebinding tratados com fonte | sinais com fonte/dataFonte em src/lib/dados.js e THREAT-MODEL.md |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
