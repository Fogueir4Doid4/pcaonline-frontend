# pcaOnline frontend

Interface da prova sintética em português, seguindo a Bancada guiada. A navegação Importar → Preparar → Explorar apresenta o conjunto fixo e consulta a API na mesma origem. A Bancada exibe variância explicada e permite escolher uma amostra para inspecionar os scores e o erro residual Q.

## Instalar, testar e gerar

Com Node **24.22.3** e npm **11.6.2**:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run build
```

O build é independente e grava os seis arquivos estáticos em `dist/`. A demonstração completa roda com o kit do backend no mesmo endereço HTTP, com `npm run dev` no checkout do backend após empacotar. Veja o [guia de agentes](AGENTS.md) e a [CI](.github/workflows/ci.yml).

## Contrato

O [snapshot OpenAPI v1](contracts/demo-v1.openapi.json) é gerado por cópia exata do contrato canônico no backend. O build deriva a rota e SHA-256, e o cliente verifica a identidade do contrato antes de renderizar. O empacotador de integração compara os dois arquivos e o smoke usa o cliente gerado contra a API real.

Ao mudar o contrato, revisar o OpenAPI no backend, sincronizar este snapshot e adaptar este cliente. Testar ambos e publicar o kit conjunto validado. Uma mudança incompatível futura abre nova versão e mantém a anterior durante a transição de clientes. A prova atual tem um único consumidor e exige a mesma impressão digital.

## Diretórios

| Caminho | Responsabilidade |
|---|---|
| [src](src/) | Marcação estática, navegação, visualização e cliente HTTP |
| [contracts](contracts/) | Snapshot de consumo |
| [scripts](scripts/) | Build e validações |
| [.github/workflows](.github/workflows/) | CI de PR e main |
