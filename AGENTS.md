# Agentes no frontend pcaOnline

Quando este checkout está em `Plataforma_Quimiometrica`, as regras comuns e científicas ficam no AGENTS.md do workspace. Em checkout isolado, o [README](README.md) define o escopo e os comandos locais.

- Responsabilidade deste repositório: interface, navegação, acessibilidade e visualização. Siga a Bancada guiada aprovada, com português, inglês e espanhol e dados sintéticos no preview.
- Consuma o snapshot do OpenAPI produzido pelo backend. Mudanças de contrato exigem sincronização e verificação dos dois builds; o cálculo científico permanece no backend.
- Execute `npm run check`, `npm test` e `npm run build`. Mudanças de UI exigem verificar fluxo principal, mensagens de falha, teclado e composição em telas estreitas.
- Atualize o README, instruções de agente e o backlog do workspace quando mudar caminho, comando, contrato, responsabilidade ou release. Registre decisões transversais em ADR.
