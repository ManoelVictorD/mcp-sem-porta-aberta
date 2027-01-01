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

## Vereditos ESP-01 a ESP-21 (correção 31/12/2026)

| ID | Departamento | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | CVE-2026-81735, CVSS 10.0 e KEV em 26/12/2026 virando auditoria de config e servidor stdio em `docs/PRODUTO.md` |
| ESP-02 | Arquitetura de software | PASSA | Núcleo puro em `src/lib/core.js`, transporte stdio em `mcp/servidor.mjs`, sem porta |
| ESP-03 | UX/UI/design system | PASSA | Selo de exposição, cartões de transporte e autenticação, tokens próprios |
| ESP-04 | Front-end | PASSA | Typecheck, console zero, textContent, forced-colors |
| ESP-05 | Back-end/API | N/A | Sem API HTTP por desenho: superfície inexistente, stdio é o contrato |
| ESP-06 | Dados/BI | PASSA | Fonte e data da CVE, validade 31/03/2027 com gate de frescor |
| ESP-07 | Mobile | PASSA | Captura mobile 390 olhada, PWA, alvos tocáveis |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages, CI, uptime, runbook e rollback documentados |
| ESP-11 | Segurança ofensiva | PASSA | Config hostil de teste, HTTP sem autenticação acusado, fuzz de entrada |
| ESP-12 | Segurança defensiva/AppSec | PASSA | Canário A49 plantado nesta correção, CodeQL, Semgrep, Gitleaks, ZAP |
| ESP-13 | Privacidade/LGPD | PASSA | Config colada só neste aparelho, sem coleta |
| ESP-14 | QA/testes todas camadas | PASSA | Golden, coverage com threshold, mutação, axe, visual 3 viewports |
| ESP-15 | Performance | PASSA | Budget medido, fontes com subset |
| ESP-16 | Acessibilidade | PASSA | Axe 0 critical/serious, foco visível, forced-colors |
| ESP-17 | Código limpo/higiene | PASSA | Lint e typecheck reais, módulos curtos |
| ESP-18 | Documentação/DX | PASSA | MCP, produto, design, matriz, runbook e especialistas |
| ESP-19 | Release/supply chain | PASSA | Lockfile, SBOM, Actions por SHA com actions.lock |
| ESP-20 | Observabilidade/registro | PASSA | Uptime, runbook específico, sem telemetria |
| ESP-21 | Dados/ML/IA | PASSA | Superfície de agente tratada como risco nomeado, sem modelo próprio |
