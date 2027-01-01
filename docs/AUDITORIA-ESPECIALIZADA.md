# Auditoria especializada do MCP Sem Porta Aberta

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

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos AUD-01 a AUD-09 (correção 31/12/2026, auditoria das 22:40)

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade de porta fechada com selo de exposição 100/100, tokens em `docs/DESIGN.md`, folha de contato sem arquétipo repetido |
| AUD-02 Layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados em `tests/visual/`: veredito porta aberta sem sobreposição, corte ou overflow |
| AUD-03 UX/navegação | PASSA | Percurso de colar a configuração ao veredito exercitado nos 3 viewports, foco visível, estados vazio e erro com próxima ação |
| AUD-04 Acessibilidade/performance | PASSA | Axe sem critical/serious, contraste AA, budget medido, forced-colors adicionado nesta correção |
| AUD-05 Front-end/código | PASSA | Console zero, zero innerHTML, lint e typecheck, alerta CodeQL de regex corrigido na causa com teste |
| AUD-06 Back-end/segurança | N/A | Superfície inexistente de rede: servidor só em stdio, sem porta aberta por desenho; protocolo testado em `tests/produto.test.js` |
| AUD-07 Full-stack/contratos | N/A | Superfície inexistente de integração HTTP; contrato MCP initialize, tools/list, tools/call e ping validado em stdio |
| AUD-08 Arsenal/referências | PASSA | Cadeia referência, decisão e evidência em `docs/ARSENAL-APLICADO.md`, com SDK oficial do MCP aplicado em stdio |
| AUD-09 Cético independente | PASSA | Refutação tentada: config HTTP em todas as interfaces refeita à mão acusando exposição crítica e canário ausente encontrado e plantado |
