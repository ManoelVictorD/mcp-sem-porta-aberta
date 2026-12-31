# Servidor MCP do MCP Sem Porta Aberta

Transporte stdio, sem porta de rede. Ferramentas expostas: `auditar_configuração` e `checklist_porta_fechada`. Nenhuma ferramenta executa comando, lê arquivo ou abre escuta HTTP.

Exemplo de configuração no cliente MCP:

```json
{
  "mcpServers": {
    "sem-porta-aberta": {
      "command": "node",
      "args": ["mcp/servidor.mjs"]
    }
  }
}
```

Se um dia HTTP for indispensável, o desenho exige escuta só em loopback, autenticação obrigatória que recusa subir sem credencial, validação de Host e origem contra rebinding de DNS e firewall. HTTP aberto sem autenticação é o erro da CVE-2026-81735 e não entra neste repositório.
