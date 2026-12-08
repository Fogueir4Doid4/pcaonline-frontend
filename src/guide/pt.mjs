export const groups = {
  understand: "Entender a PCA",
  fit: "Preparar e ajustar",
  explore: "Explorar e aplicar",
  transforms: "Transformações",
  filtering: "Filtragem e linha de base",
  normalize: "Normalização",
  scaling: "Escalonamento e centragem",
};

export const chapters = {
  modelo: { group: "understand", menu: "O modelo PCA", title: "O que a PCA vê nas amostras?", body: `
  <p class="abertura">Quando várias medidas mudam juntas, uma componente principal pode resumir esse movimento. Cada amostra ganha uma posição nessa direção, chamada <em>score</em>. Os pesos das variáveis que definem a direção são os <em>loadings</em>.</p>
  <div data-projection-example></div>
  <h2>Por que guardar mais de uma PC?</h2>
  <p>A PCA é uma análise exploratória não supervisionada. Ela encontra as direções a partir das medidas, sem usar classes como resposta. A PC1 acompanha a direção de maior variância dos dados preparados. A PC2 é perpendicular à primeira e captura a maior variância restante. Ao reter poucas PCs, o modelo reconstrói parte das medidas. O que sobra é o resíduo. Em dados reais, ele pode conter tanto ruído quanto estrutura química.</p>
  <details class="equacao"><summary>Como scores e loadings reconstroem uma medida?</summary><p>Comece pela média de treino daquela variável. Para cada PC retida, multiplique o score da amostra pelo loading da variável e some esse termo à média. O desvio é a medida processada menos a reconstrução. No exemplo, a média da banda A é 2 e a da banda B é 4. Uma amostra com score zero é reconstruída como (2, 4).</p></details>
  <p>Na bancada, experimente escolher uma amostra nos scores e comparar o observado com a reconstrução. Para preparar seus próprios dados, comece por <a href="#dados">organizar a matriz</a>.</p>
` },
  dados: { group: "understand", menu: "Amostras e variáveis", title: "O que entra na matriz?", body: `
  <p class="abertura">Em cada linha, uma amostra. Em cada coluna, a mesma medida em todas as amostras. Essa é a matriz X que a PCA recebe ao final da importação.</p>
  <h2>Uma curva por amostra</h2><p>Se o arquivo contém comprimento de onda e três colunas de absorbância, escolha <strong>Dados em colunas</strong>. Indique o comprimento de onda como eixo X e as três absorbâncias como sinais Y. O resultado são três linhas na matriz. O Y do arquivo é a medida instrumental. A PCA pode ser ajustada sem conhecer uma concentração de referência.</p>
  <h2>Uma linha por amostra</h2><p>Uma tabela de vinhos pode ter colunas de pH, etanol e acidez. Escolha <strong>Dados em linhas</strong> e marque essas propriedades como variáveis. Guarde nome, lote e réplica como identificadores. Sem eixo físico, as posições 1, 2 e 3 identificam colunas. A distância entre essas posições não tem significado químico.</p>
  <div class="nota"><strong>Uma amostra ou três?</strong><p>Três leituras da mesma amostra ajudam a medir a repetibilidade. Para avaliar o desempenho em outra amostra, mantenha as três leituras juntas na divisão de validação. Registre a unidade experimental antes de escolher os grupos.</p></div>
  <h2>Antes de confirmar</h2><p>Compare uma medida conhecida com a prévia. Confira o separador decimal, o nome, a unidade e a ordem das variáveis. Leia os cortes informados. Uma lacuna em uma curva exige manter o eixo e os sinais correspondentes alinhados. Confira a matriz final após selecionar as amostras.</p>
` },
  tecnicas: { group: "understand", menu: "Técnicas instrumentais", title: "Que dados posso explorar?", body: `
  <p class="abertura">O ponto de partida é o que cada coluna mede. A técnica ajuda a levantar hipóteses sobre a variação observada e a decidir se duas curvas são comparáveis.</p>
  <dl class="fichas">
    <dt>Infravermelho médio, ATR e Raman</dt><dd>As colunas podem representar números de onda ou deslocamentos Raman. Compare a forma das bandas e o fundo. Em ATR, o contato com o cristal pode mudar a intensidade. Em Raman, um fundo de fluorescência pode dominar a primeira PC. Inspecione curvas brutas e loadings antes de escolher uma correção.</dd>
    <dt>Infravermelho próximo (NIR)</dt><dd>Em pós, granulometria e espalhamento podem alterar nível e amplitude. Se o interesse é composição, compare o resultado centrado com <a href="#snv">SNV</a> ou <a href="#msc">MSC</a>. Se o interesse é a própria granulometria, essa variação pode ser o sinal procurado.</dd>
    <dt>UV–Vis</dt><dd>Compare absorbâncias nos mesmos comprimentos de onda, sob condições comparáveis de branco e caminho óptico. Se a concentração multiplica todo o espectro, normalizar cada curva pode apagar justamente a diferença que se deseja investigar.</dd>
    <dt>Cromatografia</dt><dd>Uma tabela de áreas de picos identificados permite comparar os mesmos analitos entre amostras. Para usar cromatogramas inteiros, verifique também o alinhamento dos picos. Grades de tempo iguais podem esconder deslocamentos de retenção.</dd>
    <dt>Difração de raios X e análise térmica</dt><dd>Em DRX, compare intensidade nos mesmos ângulos 2θ. Em DSC, compare fluxo de calor nas mesmas temperaturas e sob o mesmo programa térmico. Um pico deslocado pode refletir o material ou uma diferença de aquisição. Volte ao registro experimental para distinguir essas hipóteses.</dd>
  </dl>
` },
  faixa: { group: "fit", menu: "Faixa de análise", title: "Qual trecho vale analisar?", body: `
  <p class="abertura">Uma faixa define quais variáveis poderão influenciar o modelo. Comece pelo sinal bruto e pelo que o instrumento mede com confiança.</p>
  <ol><li><strong>Localize a informação.</strong> Compare as bandas de interesse nas diferentes amostras e nas réplicas. Procure saturação, bordas ruidosas e regiões afetadas pelo suporte ou solvente.</li><li><strong>Escolha e confira o intervalo.</strong> Na etapa Faixa, arraste no gráfico ou informe os limites. Confira a unidade e o trecho sombreado. A mesma faixa entra em todas as curvas antes do tratamento.</li><li><strong>Registre o motivo.</strong> Compare a faixa completa com o recorte nos dados de desenvolvimento. Escolher a faixa olhando a separação do lote externo compromete seu uso como teste independente.</li></ol>
  <div class="nota"><strong>Exemplo das tintas azuis</strong><p>Lopes e colaboradores mediram por ATR a tinta depositada sobre papel. Para um experimento desse tipo, uma pergunta prática é quais bandas também aparecem no papel sem tinta. Medir o suporte ajuda a decidir quais diferenças podem ser atribuídas à tinta.</p></div>
  <p>Em uma tabela de propriedades, escolha pH, densidade ou acidez pelo significado de cada coluna na importação. Derivar ao longo dessa lista produziria um resultado dependente da ordem dos nomes.</p>
` },
  preparo: { group: "fit", menu: "Escolha do pré-processamento", title: "O que o tratamento deve preservar?", body: `
  <p class="abertura">Se duas amostras diferem apenas em intensidade, essa diferença interessa ao experimento? Responder a essa pergunta ajuda mais do que escolher um tratamento pelo nome da técnica.</p>
  <dl class="fichas">
    <dt>Comparar desvios do perfil médio</dt><dd>A <a href="#centrar">centragem na média</a> subtrai de cada coluna a média do treino. Se uma banda tem média 10, uma leitura 12 passa a +2. A PCA da bancada centra as colunas internamente mesmo com a lista de tratamentos vazia.</dd>
    <dt>Comparar propriedades com escalas diferentes</dt><dd>O <a href="#auto">autoescalonamento</a> também divide a coluna pelo seu desvio-padrão de treino. Um desvio de duas unidades numa coluna com desvio-padrão 4 passa a 0,5. Confira se a dispersão das pequenas variáveis supera o ruído antes de lhes dar o mesmo peso inicial.</dd>
    <dt>Comparar formas de curvas</dt><dd>A <a href="#media">normalização pela média</a> divide cada curva por sua própria média. A <a href="#snv">SNV</a> subtrai a média da própria curva e divide pelo seu desvio-padrão. Ambas usam valores ao longo da linha. O autoescalonamento usa valores entre amostras na coluna.</dd>
    <dt>Investigar fundo ou ruído</dt><dd>Inspecione o fundo antes de usar <a href="#baseline_pontos">âncoras de linha de base</a>. Na <a href="#savgol">derivada Savitzky–Golay</a>, compare a janela com a largura das bandas e confira as bordas. Derivar pode amplificar ruído.</dd>
  </dl>
  <h2>A ordem muda o resultado</h2><p>Para dividir pela intensidade média original e depois derivar, normalize primeiro. Após a derivada, a média pode ficar próxima de zero. Na bancada, leia a lista de cima para baixo e inspecione a saída de cada etapa. Na validação e na projeção externa, a média por coluna, as escalas e a referência de MSC vêm do treino.</p>
` },
  componentes: { group: "fit", menu: "Componentes e validação", title: "Quantas componentes reter?", body: `
  <p class="abertura">Uma PC explica uma fração da variação de X na faixa e na escala escolhidas. Um percentual alto pode descrever um fundo instrumental. Uma PC pequena pode revelar uma banda reprodutível.</p>
  <h2>Leia as curvas em conjunto</h2><p>A variância individual mostra quanto cada PC acrescenta. A acumulada soma essas parcelas. Observe onde o ganho diminui e examine os loadings, as amostras e os resíduos. Reter mais PCs sempre permite manter ou reduzir o erro de reconstrução do treino. Esse ganho, sozinho, não mede a capacidade de generalizar.</p>
  <h2>Como a bancada calcula a validação cruzada</h2><ol><li>Separe amostras de treino e de validação. Se há réplicas, configure o agrupamento para manter a unidade experimental inteira em cada divisão. A opção de agrupar usa os rótulos de classe informados.</li><li>O treino define o modelo e os parâmetros compartilhados de pré-processamento. Em cada amostra de validação já processada, a bancada esconde um bloco de variáveis e estima os scores usando as posições restantes. Repete a operação para os outros blocos.</li><li>O RMSECV resume os erros nesses blocos. A sugestão é a menor quantidade de PCs cuja média de erro fica até um erro padrão acima da menor média. Compare a sugestão com a interpretação química.</li></ol>
  <div class="nota"><strong>O que o erro mede?</strong><p>O erro se refere ao espaço processado. Tratamentos por curva podem usar a curva inteira antes de ocultar o bloco. Em tabelas, a ordem das colunas define quais medidas são escondidas juntas. Para avaliar uma escolha de faixa, tratamento e PCs, reserve amostras independentes desde o início.</p></div>
` },
  graficos: { group: "explore", menu: "Scores, loadings e variância", title: "Como ler os gráficos juntos?", body: `
  <p class="abertura">Comece por duas amostras que se afastam nos scores. Observe em qual PC elas diferem, abra o loading dessa PC e volte às medidas dessas amostras.</p>
  <dl class="fichas">
    <dt>Scores · quais amostras se parecem?</dt><dd>Cada ponto é uma amostra projetada nas PCs exibidas. Pontos vizinhos podem diferir em outra PC ou no resíduo. Troque os eixos e compare os rótulos com a ordem de aquisição e o lote. Uma separação visual sugere uma hipótese para investigar.</dd>
    <dt>Loadings · quais medidas acompanham essa diferença?</dt><dd>O loading é o peso da variável na direção escolhida. Um score positivo combinado com um peso positivo acrescenta um termo positivo à reconstrução daquela variável, em relação à média. Scores e loadings da mesma PC podem inverter o sinal juntos e dar a mesma reconstrução.</dd>
    <dt>Biplot · como ler as setas?</dt><dd>Em tabelas com até 12 variáveis e duas PCs retidas com variância positiva, a bancada combina pontos e setas. Para uma mesma seta, compare a projeção de duas amostras ao longo dela. A que avança mais nessa direção tem maior valor reconstruído da variável nesse plano. O painel usa escala simétrica para amostras e variáveis.</dd>
    <dt>Variância por posição · onde a curva foi representada?</dt><dd>Em curvas, a espessura de cada área mostra a porcentagem da variância <em>naquela posição</em> capturada pela PC. A soma é a fração capturada pelas PCs escolhidas. Uma posição constante fica em branco. O gráfico de variância explicada ao lado resume a matriz inteira.</dd>
    <dt>Mapa de calor · em que PC cada amostra se destaca?</dt><dd>Cada coluna mostra os scores em unidades de desvio-padrão da própria PC. Procure uma linha com contraste forte, selecione a amostra e confira sua medida bruta e seu resíduo.</dd>
  </dl>
  <div class="nota"><strong>Uma leitura do estudo das canetas</strong><p>Após derivar os espectros de tinta, as duas primeiras PCs capturaram 72,11% da variância e os modelos de caneta apareceram mais separados nos scores. Os autores encontraram uma representação mais fácil de interpretar mesmo com menor porcentagem acumulada. Para identificar uma caneta desconhecida, ainda seria preciso avaliar essa decisão em amostras independentes.</p></div>
` },
  diagnosticos: { group: "explore", menu: "Reconstrução e diagnósticos", title: "O que torna uma amostra diferente?", body: `
  <p class="abertura">Uma curva pode seguir o padrão conhecido com intensidade incomum, ou apresentar uma banda que o modelo mal reconstrói. Os diagnósticos ajudam a distinguir essas situações.</p>
  <dl class="fichas"><dt>T² de Hotelling · posição dentro do modelo</dt><dd>Soma os scores ao quadrado divididos pelas variâncias das respectivas PCs retidas. Cresce quando a amostra está longe do centro em relação à dispersão aprendida nessas direções.</dd>
  <dt>Q residual · parte que ficou de fora</dt><dd>Subtraia a reconstrução do valor observado em cada variável processada. Q soma esses desvios ao quadrado. O RMSE por amostra é √(Q / número de variáveis). O gráfico de desvio mostra em quais bandas ou propriedades o erro se concentra.</dd></dl>
  <div class="nota"><strong>Experimente com duas bandas</strong><p>Uma mudança exatamente ao longo da PC1 pode elevar T² com Q igual a zero. Uma mudança perpendicular pode deixar o score no centro e produzir Q alto. Alterne as duas amostras no <a href="#modelo">exemplo de projeção</a>.</p></div>
  <h2>Como ler a referência de 95%</h2><p>Em Explorar, a elipse global em 2D descreve os scores de ajuste nas duas PCs escolhidas. Os limites de Q e T² são individuais e dependem de hipóteses como independência e uma distribuição de referência adequada. Estar fora pede investigar a coleta, a medida e a química. Antes de excluir uma amostra, registre a justificativa e compare as revisões.</p>
` },
  externas: { group: "explore", menu: "Aplicação a um novo lote", title: "O novo lote segue o modelo?", body: `
  <p class="abertura">Congele a revisão usada como referência. Cada amostra externa passa pela faixa e pelo tratamento dessa revisão e é projetada nas direções que a calibração já definiu.</p>
  <ol><li><strong>Confira a comparabilidade.</strong> Verifique técnica, unidades, identidade e ordem das variáveis. Em curvas, confirme também a grade do eixo. Importe o lote e, se quiser, acrescente amostras e rótulos de classe.</li><li><strong>Leia a projeção.</strong> Compare amostras externas e de calibração nos mesmos eixos. Em Aplicar, a elipse em 2D e o elipsoide em 3D usam a referência preditiva para uma nova observação nas PCs mostradas, quando estimável.</li><li><strong>Investigue o desvio.</strong> Escolha uma amostra, confira o sinal bruto e localize os resíduos na escala processada. Um ponto dentro da elipse pode ter Q alto por uma banda ausente da calibração.</li></ol>
  <h2>O que a tabela do lote resume?</h2><p>O RMSE de X mede erro de reconstrução das variáveis processadas. O R²X do lote compara a soma dos resíduos quadráticos com a soma dos desvios quadráticos em relação ao centro da calibração. Se essa última soma é zero, o índice fica indisponível. O RMSECV, quando disponível, vem da validação cruzada do modelo de referência. Nenhuma dessas medidas quantifica erro de previsão de uma concentração Y.</p>
` },
  leituras: { group: "explore", menu: "Referências", title: "Referências", body: `
  <ul>
    <li>Rasmus Bro e Age K. Smilde. <a href="https://doi.org/10.1039/C3AY41907J"><em>Principal component analysis</em></a>. Analytical Methods, 2014, vol. 6.</li>
    <li>Rosylane E. C. Lopes e colaboradores. <em>Aplicação da Análise por Componentes Principais (PCA) na identificação de marcas de canetas esferográficas</em>. XV ENEQ, 2010.</li>
    <li>Renato Lajarim Carneiro. <em>Quimiometria II — Análise multivariada de dados químicos</em>. UFSCar, 2024.</li>
    <li>Barry K. Lavine e Jerome Workman Jr. <a href="https://doi.org/10.1021/ac303193j"><em>Chemometrics</em></a>. Analytical Chemistry, 2013, vol. 85.</li>
  </ul>
` },
};

export const methods = {
  abs: { group: "transforms", title: "Valor absoluto",
    principle: "Substitui cada valor y por |y|. Ex.: −3 vira 3. O sinal original é perdido; use somente se ele não tiver significado para a análise.",
    application: "Recuperar a magnitude de uma resposta bipolar",
    reading: "Imagine que a magnitude de um sinal de corrente seja a medida de interesse. Na entrada, um dos lobos cruza o zero. Na saída, a porção negativa se dobra para cima e o zero permanece fixo.",
    caution: "Sinais de +2 e −2 passam a valer 2. Se a polaridade identifica o sentido de uma reação, essa informação desaparece.",
    parameters: [],
  },
  log10: { group: "transforms", title: "Log10",
    principle: "Aplica log10(y) a cada valor. Ex.: 10 vira 1 e 100 vira 2. Exige valores estritamente positivos. Não adicionamos constantes para contornar zero ou números negativos.",
    application: "Comparar mudanças em ordens de grandeza",
    reading: "Em uma série de intensidades positivas, dobrar de 10 para 20 produz a mesma diferença logarítmica que dobrar de 100 para 200. Observe a compressão dos picos mais altos.",
    caution: "Valores próximos de zero ficam muito distantes na escala logarítmica. Verifique limites de detecção. O painel exige valores estritamente positivos.",
    parameters: [],
  },
  raiz: { group: "transforms", title: "Raiz quadrada",
    principle: "Aplica √y. Pode reduzir o peso relativo de valores grandes. Exige valores ≥ 0. Ex.: 9 vira 3.",
    application: "Comprimir picos intensos em contagens",
    reading: "Considere um detector cuja variância cresce com a contagem. A raiz pode reduzir essa dependência. Compare o contraste entre o pico mais alto e o fundo nas duas figuras.",
    caution: "A raiz aceita zero. Resultados negativos após subtração de branco exigem investigar o branco e o modelo de ruído.",
    parameters: [],
  },
  baseline_pontos: { group: "filtering", title: "Linha de base · pontos",
    principle: "Subtrai uma linha de base linear por trechos, passando pelos valores Y interpolados nas posições X escolhidas. Fora dos pontos extremos, mantém a linha de base constante. Use pontos que representem a base, sem picos. Campo vazio usa os extremos do intervalo atual.",
    application: "Retirar um fundo definido por regiões de referência",
    reading: "Escolha coordenadas onde se espera apenas o fundo. A bancada interpola uma base linear entre as âncoras de cada curva e subtrai essa base. Neste exemplo os extremos são as âncoras e passam a zero.",
    caution: "Uma âncora no topo de uma banda subtrai parte do próprio sinal analítico. Confira as âncoras em todas as amostras.",
    parameters: [["Pontos X","Extremos do eixo","Informe as posições X separadas por ponto e vírgula. Aceita decimal com ponto ou vírgula. Devem estar dentro da faixa atual e não podem se repetir. Sem eixo físico, use os índices das variáveis. Vazio = extremos."]],
  },
  baseline_asls: { group: "filtering", title: "Linha de base · AsLS",
    principle: "Mínimos quadrados assimétricos com penalidade de segunda diferença (AsLS). Ajusta uma base suave por amostra e a subtrai. λ controla suavidade; p distingue picos da base. A penalidade usa o índice dos pontos, não o espaçamento físico de X. Confira a prévia para evitar remover sinal químico.",
    application: "Estimar o fundo suave sob bandas positivas",
    reading: "Um fundo pode subir com o eixo enquanto os picos são locais. O AsLS ajusta uma curva suave com pesos assimétricos e subtrai essa estimativa. Observe a região entre os dois picos.",
    caution: "Uma base flexível demais acompanha bandas largas. Compare o resultado ao espectro bruto e avalie o aviso de convergência.",
    parameters: [["Suavidade λ",100000,"λ maior produz uma base mais lisa. Intervalo permitido de 0,000001 a 1000000000000. O valor adequado depende do número de pontos e da forma da base."],["Assimetria p",0.01,"Entre 0 e 1, sem incluir extremos. p pequeno favorece base abaixo de picos positivos; p próximo de 1 favorece picos negativos."],["Máximo de iterações",20,"Limite do refinamento da base por amostra. A prévia informa quando alguma curva alcança o limite sem convergir. Aumente se necessário, até 100."]],
  },
  detrend: { group: "filtering", title: "Detrend polinomial",
    principle: "Ajusta e subtrai uma tendência polinomial de cada amostra pelo eixo X. Grau 0 remove o nível; grau 1 remove uma reta; grau 2 também remove curvatura. Pode remover tendências de interesse químico: compare com os dados brutos.",
    application: "Remover uma tendência ao longo do eixo",
    reading: "Uma deriva linear do detector inclina toda a curva. Ajuste uma reta a todos os pontos de cada amostra e subtraia os valores previstos. O exemplo usa grau 1.",
    caution: "Picos largos também pesam no ajuste. Um polinômio de grau alto pode absorver variação química lenta.",
    parameters: [["Grau",1,"Inteiro de 0 a 5, menor que o número de variáveis. A tendência é estimada usando todos os pontos da amostra no intervalo atual."]],
  },
  savgol: { group: "filtering", title: "Derivada · SavGol",
    principle: "Deriva a curva usando um polinômio local Savitzky–Golay. Reduz mudanças de nível/base, mas pode aumentar ruído. Requer variáveis ordenadas com significado de vizinhança. Se X não for uniforme, interpola para uma malha uniforme antes de derivar.",
    application: "Realçar inclinações e ombros de bandas",
    reading: "A primeira derivada converte a subida de uma banda em um lóbulo positivo e a descida em um negativo. Perto do máximo de uma banda isolada aparece um cruzamento por zero.",
    caution: "A derivação amplia ruído e muda a unidade para sinal por unidade de eixo elevada à ordem. Confira a janela em relação à largura da banda e inspecione as bordas.",
    parameters: [["Ordem da derivada",1,"1 = primeira derivada; 2 = segunda; 3 = terceira. O grau do polinômio precisa ser igual ou maior. A unidade do resultado muda com a ordem."],["Janela ímpar",15,"Número ímpar de pontos usados em cada ajuste local. Deve caber no intervalo selecionado. Janela maior suaviza mais e pode apagar picos estreitos."],["Grau do polinômio",2,"Inteiro menor que a janela e pelo menos igual à ordem da derivada."]],
  },
  suavizar_savgol: { group: "filtering", title: "Suavização · SavGol",
    principle: "Suaviza cada curva por ajustes polinomiais locais, sem derivar. Requer uma sequência de variáveis ordenadas. X não uniforme é interpolado para uma malha uniforme com o mesmo número de pontos.",
    application: "Atenuar oscilações rápidas do detector",
    reading: "Um polinômio local estima o sinal no centro de cada janela. Observe as pequenas oscilações sobre as bandas, comparando a altura e a largura dos picos antes e depois.",
    caution: "Uma janela mais larga pode achatar ou fundir bandas. A proximidade entre variáveis precisa ter significado físico.",
    parameters: [["Janela ímpar",15,"Número ímpar de pontos; mínimo 3 e máximo igual ao número de pontos atuais. Aumentar reduz ruído, mas pode distorcer picos estreitos."],["Grau do polinômio",2,"Inteiro de 0 até janela−1. Grau 2 ajusta parábolas locais. Não calcula derivadas."]],
  },
  media: { group: "normalize", title: "Normalização pela média",
    principle: "Divide cada amostra pela sua própria média na etapa atual. Ex.: [2,4,6] vira [0,5;1;1,5]. Se quiser a média bruta como divisor de uma derivada, normalize antes de derivar. Bloqueia médias próximas de zero.",
    application: "Comparar o perfil relativo de cada curva",
    reading: "Duas aquisições com ganho diferente podem manter as proporções entre bandas. Dividir a linha pela própria média aproxima os perfis. Uma intensidade duas vezes maior que a média passa a valer 2.",
    caution: "A intensidade absoluta se perde. Após uma derivada, a média pode ficar próxima de zero.",
    parameters: [],
  },
  minmax: { group: "normalize", title: "Normalização 0–1",
    principle: "Por amostra, calcula (y−mínimo)/(máximo−mínimo). O menor valor vira 0 e o maior 1. Amostras constantes não podem ser normalizadas assim. Não é escala por variável entre amostras.",
    application: "Colocar as curvas entre dois extremos comuns",
    reading: "Uma curva com mínimo 2 e máximo 6 leva o valor 4 a 0,5. Nos gráficos, cada amostra passa a tocar 0 e 1. Compare as posições e as proporções internas dos picos.",
    caution: "Um único pico espúrio pode definir o máximo e comprimir todas as outras intensidades.",
    parameters: [],
  },
  normalizar: { group: "normalize", title: "Normalizar · norma ou área",
    principle: "Divide cada amostra por um único divisor. L2 usa √Σy²; L1 usa Σ|y|; máximo usa max|y|; área usa a integral trapezoidal de |y| em X. Preserva o sinal. Bloqueia divisor próximo de zero.",
    application: "Comparar curvas com a mesma norma",
    reading: "Com L2, cada espectro passa a ser um vetor de comprimento unitário. Compare a forma quando a quantidade total de material varia. Com área, a integral absoluta em X passa a valer 1.",
    caution: "A banda dominante também domina o divisor. Uma diferença global de concentração pode desaparecer.",
    parameters: [["Divisor","Norma L2","L2 produz norma euclidiana 1. L1 produz soma dos módulos 1. Máximo produz max|y|=1. Área usa o espaçamento real de X; sem X físico, integra pelo índice das variáveis."]],
  },
  snv: { group: "normalize", title: "SNV",
    principle: "Standard Normal Variate: por amostra, subtrai a média da curva e divide pelo desvio padrão amostral (n−1). A curva fica com média 0 e desvio 1. Requer ao menos duas variáveis e uma curva não constante. Difere do autoescalonamento, que atua por variável.",
    application: "Reduzir diferenças de nível e ganho entre espectros",
    reading: "Em pós, o espalhamento pode deslocar e esticar o espectro. Cada amostra usa sua própria média e dispersão. Compare a posição do fundo e o contraste entre bandas na saída.",
    caution: "Toda a faixa selecionada participa da estimativa. Uma banda intensa variável pode modificar o restante do espectro corrigido.",
    parameters: [],
  },
  msc: { group: "normalize", title: "MSC · referência média",
    principle: "Multiplicative Scatter Correction: ajusta y=a+b×referência e retorna (y−a)/b. A referência é a curva média do conjunto de ajuste nesta etapa. Na CV, vem somente do treino e é reutilizada na validação. Referência constante ou inclinação próxima de zero é bloqueada.",
    application: "Corrigir deslocamento e ganho em relação a um espectro de referência",
    reading: "A curva média de treino serve de referência. A regressão de cada amostra estima o deslocamento aditivo e o ganho multiplicativo. Perfis de forma semelhante se aproximam após a correção.",
    caution: "Misturas com bandas realmente diferentes podem se ajustar mal à referência. Na validação é preciso reutilizar a referência calculada no treino.",
    parameters: [],
  },
  centrar: { group: "scaling", title: "Centragem na média",
    principle: "Por variável (coluna), subtrai a média entre as amostras. Na CV aprende a média apenas no treino. A PCA centraliza internamente mesmo se esta etapa não for adicionada.",
    application: "Interpretar desvios em relação ao perfil médio",
    reading: "Em cada posição de X, calcule a média entre amostras. Uma intensidade 12 onde a média é 10 passa a +2. Na saída as curvas se distribuem em torno de zero em cada posição.",
    caution: "As unidades originais permanecem. Variáveis com grande variância absoluta ainda podem dominar as primeiras componentes.",
    parameters: [],
  },
  mediana: { group: "scaling", title: "Centragem na mediana",
    principle: "Por variável, subtrai a mediana das amostras de treino. É menos sensível a valores extremos que a média. A PCA ainda subtrairá sua própria média interna antes da decomposição.",
    application: "Comparar amostras com o perfil mediano",
    reading: "Em cada posição subtraia o valor central ordenado. A curva extrema influencia menos esse centro. Com três amostras, a intensidade intermediária de cada posição passa a zero.",
    caution: "Nesta PCA a centragem interna subsequente cancela uma simples translação por coluna. Apenas trocar média por mediana antes dessa PCA não produz uma PCA robusta.",
    parameters: [],
  },
  auto: { group: "scaling", title: "Autoescalonamento",
    principle: "Por variável, subtrai a média e divide pelo desvio padrão amostral (n−1) entre amostras. Dá peso semelhante a variáveis com unidades diferentes, mas também pode aumentar o peso de ruído. Variáveis constantes no treino usam escala 1.",
    application: "Equilibrar variáveis medidas em escalas diferentes",
    reading: "Em uma tabela com medidas de massa e concentração, cada desvio passa a ser expresso em desvios-padrão da respectiva variável. Compare a dispersão entre curvas nas regiões de maior e menor intensidade.",
    caution: "Uma variável pouco reprodutível também pode receber peso alto. Antes de escalar, confira repetibilidade, brancos e colunas quase constantes.",
    parameters: [],
  },
  pareto: { group: "scaling", title: "Escala Pareto",
    principle: "Por variável, calcula (y−média)/√s, em que s é o desvio padrão amostral do treino. É uma escala intermediária entre apenas centrar e autoescalonar. Variáveis constantes no treino usam escala 1.",
    application: "Moderar a influência das variáveis mais dispersas",
    reading: "A divisão pela raiz do desvio-padrão reduz diferenças de dispersão sem igualá-las. Compare as regiões de maior e menor contraste com os exemplos de centragem e de autoescalonamento.",
    caution: "O peso ainda depende das unidades. Trocar a unidade de apenas uma coluna pode alterar os scores.",
    parameters: [],
  },
  vast: { group: "scaling", title: "Escala VAST",
    principle: "Por variável, calcula (y−média)×média/s² usando o treino. Favorece variáveis de menor variação relativa. Nesta versão requer média positiva nas variáveis não constantes. Use antes de centrar. Constantes no treino usam escala 1.",
    application: "Dar mais peso a variáveis relativamente estáveis",
    reading: "Uma variável com média alta e pequeno desvio relativo ganha peso. Compare a dispersão no fundo positivo com a dispersão perto dos picos variáveis.",
    caution: "Estimativas pequenas de variância podem ser instáveis. Use médias positivas e avalie a estabilidade com réplicas independentes antes de interpretar os pesos.",
    parameters: [],
  },
  nivel: { group: "scaling", title: "Escala por nível · média",
    principle: "Por variável, calcula (y−média)/média do treino. Expressa desvios relativos ao nível médio. Bloqueia média próxima de zero; médias negativas invertem o sinal daquela variável.",
    application: "Expressar variações como frações do nível médio",
    reading: "Se a média de uma coluna é 100, um valor de 110 passa a 0,10. Um aumento de 10% em outra coluna positiva tem a mesma interpretação, mesmo que a intensidade original seja menor.",
    caution: "Médias muito próximas de zero tornam a razão instável. Verifique se a origem da escala torna a mudança relativa interpretável.",
    parameters: [],
  },
  escala_amplitude: { group: "scaling", title: "Escala por amplitude · variável",
    principle: "Por variável, calcula (y−média)/(máximo−mínimo) entre amostras de treino. Difere da normalização 0–1 por amostra. Sensível a valores extremos. Variáveis constantes no treino usam escala 1.",
    application: "Expressar diferenças por fração da amplitude observada",
    reading: "Em cada variável compare mínimo e máximo entre as amostras. Depois da centragem, a distância entre o menor e o maior valor passa a 1 para cada coluna não constante.",
    caution: "Uma amostra extrema pode ditar a escala de toda a coluna. A amplitude também depende de quais amostras foram usadas no treino.",
    parameters: [],
  },
};

export const projection = {
  title: "Uma componente, duas medidas",
  description: "Três amostras de referência deram intensidades (1, 2), (2, 4) e (3, 6) em duas bandas. A reta da PC1 passa pela média (2, 4) e acompanha toda a variação dessas três amostras.",
  choose: "Compare uma nova amostra",
  profile: "As duas bandas aumentam juntas",
  deviation: "Uma banda sobe e a outra desce",
};

export const methodNotes = {
  curves: "Três curvas sintéticas compartilham um eixo ordenado e apresentam variações de fundo, intensidade e ruído. Compare a mesma amostra nos dois gráficos e confira os valores do eixo vertical em cada um.",
  sequenceTitle: "Como combinar etapas",
  sequence: "Cada etapa recebe a saída da anterior. Para dividir uma curva pela intensidade média original e depois derivar, normalize primeiro. A média de uma derivada pode se aproximar de zero. Métodos por amostra atuam ao longo da linha. Centragem e escalas por variável comparam as linhas em cada coluna. Na validação, referências, centros e escalas entre amostras são estimados no treino.",
};
