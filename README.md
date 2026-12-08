# pcaOnline frontend

Interface da prova sintética em português, inglês e espanhol, seguindo a Bancada guiada. A navegação Importar → Preparar → Explorar apresenta o conjunto fixo e consulta a API na mesma origem. A Bancada exibe variância explicada e permite escolher uma amostra para inspecionar os scores e o erro residual Q.

## Instalar, testar e gerar

Com Node **24.22.3** e npm **11.6.2**:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run build
```

O build é independente e grava a bancada, o guia e seus módulos estáticos em `dist/`. Para abrir a demonstração completa, execute `npm run dev` no checkout irmão do backend. A prévia gera o kit a partir dos arquivos atuais com o mesmo empacotador usado na promoção. Veja o [guia de agentes](AGENTS.md) e a [CI](.github/workflows/ci.yml).

## Idiomas e guia de PCA

O menu do cabeçalho segue o idioma do navegador na primeira visita. A escolha manual fica salva neste navegador e vale para a bancada e o guia. A troca formata a apresentação de números e percentuais e preserva os identificadores e o resultado recebido da API.

O **Guia de PCA** abre em outra aba na rota `/guia`. Ele reúne dez capítulos, a projeção interativa de duas bandas e exemplos de 20 métodos de pré-processamento com curvas sintéticas exportadas do laboratório PCA. Links como `/guia#savgol` apontam para o mesmo assunto nos três idiomas.

Ao mudar um texto, atualize [messages.mjs](src/messages.mjs) e os catálogos do [guia](src/guide/) conforme o conteúdo afetado. O laboratório local usa a mesma relação de arquivos que o build web, em [guide-assets.json](guide-assets.json). Mantenha as chaves, os parâmetros e os links internos iguais entre idiomas. Novos arquivos de build também entram na lista de assets de release do backend.

## Contrato

O [snapshot OpenAPI v1](contracts/demo-v1.openapi.json) é gerado por cópia exata do contrato canônico no backend. O build deriva a rota e SHA-256, e o cliente verifica a identidade do contrato antes de renderizar. O empacotador de integração compara os dois arquivos e o smoke usa o cliente gerado contra a API real.

Ao mudar o contrato, revisar o OpenAPI no backend, sincronizar este snapshot e adaptar este cliente. Testar ambos e publicar o kit conjunto validado. Uma mudança incompatível futura abre nova versão e mantém a anterior durante a transição de clientes. A prova atual tem um único consumidor e exige a mesma impressão digital.

## Diretórios

| Caminho | Responsabilidade |
|---|---|
| [src](src/) | Marcação estática, navegação, idiomas, visualização e cliente HTTP |
| [src/guide](src/guide/) | Capítulos, métodos e exemplos sintéticos do guia |
| [contracts](contracts/) | Snapshot de consumo |
| [scripts](scripts/) | Build e validações |
| [.github/workflows](.github/workflows/) | CI de PR e main |
