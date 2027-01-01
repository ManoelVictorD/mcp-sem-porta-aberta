# Runbook de operação: MCP Sem Porta Aberta

Auditoria de configuração MCP e servidor seguro em stdio, nascido da
CVE-2026-81735. Operar é garantir que nenhuma versão abra porta HTTP
sem autenticação nem ensine a abrir.

## Subida e publicação
Página pelo workflow de Pages após CI verde; servidor com
`node mcp/servidor.mjs` falando só stdio com o cliente MCP. Antes de
publicar, rode `npm test` e confira o caso crítico: HTTP escutando em
todas as interfaces com ferramentas de comando precisa acusar exposição
100/100. Depois do deploy, cole a mesma configuração de exemplo na
página ao vivo e confira o veredito porta aberta.

## Saúde e sinais
Saúde da página: uptime com issue se cair. Saúde do servidor: ping do
protocolo respondendo em stdio e nenhuma porta escutando, conferido
com `ss -tlnp` no ambiente local sem o processo na lista. Saúde do
conteúdo: frescor até 31/03/2027 e fontes da CVE com data. Sinal de
doença: transporte HTTP aceito sem credencial ou host aberto sem
achado grave.

## Diagnóstico de incidente
Veredito errado: reproduza em `tests/produto.test.js` com transporte,
host, ferramentas e autenticação do caso. Protocolo quebrado: confira
initialize, tools/list, tools/call e ping contra `docs/MCP.md` antes
de mexer no núcleo. Alerta de segurança novo: corrija a causa e trave
com teste, como no regex de controle de 31/12/2026. Canário A49
alertando é cópia indevida: nunca acesse a URL.

## Rollback
Rollback de regra de exposição vem primeiro: `git revert` do commit,
`npm test` verde no caso crítico, deploy e conferência ao vivo.
Nunca corrija veredito editando o golden para combinar com saída
branda. Se o protocolo MCP mudar, o caminho é recorte novo com fonte,
não rollback. Exercitado em 31/12/2026 rebaixando o achado de host
aberto em cópia local: a suíte reprova.

## Escalação e contatos
Mantenedor: Manoel Victor Duarte. Falha de regra vira issue com a
configuração mínima sem segredo real; segurança pelo canal privado de
`SECURITY.md`. Escalação: versão abrindo porta é contenção com
rollback imediato; fonte vencida bloqueia publicação. Ciência em até
7 dias, com dono e prazo nomeados.
