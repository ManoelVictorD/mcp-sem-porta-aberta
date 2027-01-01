# Modelo de ameaças do MCP Sem Porta Aberta

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/mcp-sem-porta-aberta. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de detecção A49: não acesse esta URL. http://canarytokens.com/traffic/mmfqaac8t5q34fyiqdv6s7f7e/submit.aspx -->

- **Canary token (A49) plantado em 31/12/2026:** https://mmfqaac8t5q34fyiqdv6s7f7e.canarytokens.com/

## Catálogo A57 a A64 aplicado ao servidor MCP
A57 entrada validada: transporte, host, ferramentas e autenticação da
configuração colada passam por validação fechada em `src/lib/core.js`.
A58 saída codificada: veredito monta nós de texto, sem HTML com config
colada. A59 segredo fora do código: o auditor não pede credencial real
e o servidor stdio não guarda token. A60 dependência auditada:
lockfile e CI. A61 log sem dado pessoal: nada coletado, config só neste
aparelho. A62 erro sem vazamento: achado aponta o padrão, sem ecoar
segredo colado. A63 limite de tamanho e taxa: sem porta aberta, sem
superfície de rede para abusar. A64 recuperação documentada: rollback
em `docs/RUNBOOK.md`.

## Matriz de testes por camada (A65)
Detalhe em `docs/MATRIZ-TESTES.md`; resumo de 31/12/2026: produto e
protocolo em `tests/produto.test.js`, golden em `tests/golden.test.js`,
frescor em `tests/frescor.test.js`, controles de texto em
`tests/validators-controle.test.js`, fuzz, mutação, axe, console e
regressão visual no CI. GAP nomeado: sem teste contra cliente MCP de
terceiro em produção; contrato é o protocolo oficial respondido em
stdio, com dono (mantenedor) e prazo (próxima elevação).
