export const groups = {
  understand: "Entender la PCA",
  fit: "Preparar y ajustar",
  explore: "Explorar y aplicar",
  transforms: "Transformaciones",
  filtering: "Filtrado y línea de base",
  normalize: "Normalización",
  scaling: "Escalado y centrado",
};

export const chapters = {
  modelo: { group: "understand", menu: "El modelo PCA", title: "¿Qué ve la PCA en las muestras?", body: `
  <p class="abertura">Cuando varias medidas cambian juntas, una componente principal puede resumir ese movimiento. Cada muestra ocupa una posición en esa dirección, llamada <em>puntuación</em> o <em>score</em>. Los pesos que definen la dirección se llaman <em>cargas</em> o <em>loadings</em>.</p>
  <div data-projection-example></div>
  <h2>¿Por qué conservar más de una componente?</h2>
  <p>La PCA es un análisis exploratorio no supervisado. Encuentra las direcciones a partir de las medidas, sin usar las clases como respuesta. PC1 sigue la dirección de mayor varianza en los datos preparados. PC2 es perpendicular a PC1 y captura la mayor varianza restante. Al conservar pocas componentes, el modelo reconstruye parte de las medidas. Lo que queda es el residuo, que puede contener ruido y estructura química.</p>
  <details class="equacao"><summary>¿Cómo reconstruyen una medida las puntuaciones y las cargas?</summary><p>Comience por la media de entrenamiento de la variable. Por cada componente retenida, multiplique la puntuación de la muestra por la carga de la variable y sume ese término a la media. El residuo es la medida procesada menos su reconstrucción. En el ejemplo, las medias son 2 en la banda A y 4 en la banda B. Una muestra con puntuación cero se reconstruye como (2, 4).</p></details>
  <p>En el banco local, seleccione una muestra en las puntuaciones y compare los valores observados con la reconstrucción. Para preparar sus datos, comience por <a href="#dados">organizar la matriz</a>.</p>
` },
  dados: { group: "understand", menu: "Muestras y variables", title: "¿Qué entra en la matriz?", body: `
  <p class="abertura">En cada fila hay una muestra. En cada columna se registra la misma medida para todas las muestras. Esta es la matriz X que recibe la PCA al final de la importación.</p>
  <h2>Una curva por muestra</h2><p>Si un archivo tiene longitud de onda y tres columnas de absorbancia, elija <strong>Datos en columnas</strong>. Indique la longitud de onda como eje X y las tres absorbancias como señales Y. La matriz resultante tiene tres filas. La Y del archivo representa la medida instrumental. Se puede ajustar la PCA sin conocer una concentración de referencia.</p>
  <h2>Una fila por muestra</h2><p>Una tabla de vinos puede tener columnas de pH, etanol y acidez. Elija <strong>Datos en filas</strong> y marque esas propiedades como variables. Conserve el nombre, lote y réplica como identificadores. Sin un eje físico, las posiciones 1, 2 y 3 identifican las columnas. La distancia entre esas posiciones carece de significado químico.</p>
  <div class="nota"><strong>¿Una muestra o tres?</strong><p>Tres lecturas de la misma muestra ayudan a medir la repetibilidad. Para evaluar el rendimiento en otra muestra, mantenga las tres lecturas juntas en la partición de validación. Registre la unidad experimental antes de definir los grupos.</p></div>
  <h2>Antes de confirmar</h2><p>Compare una medida conocida con la vista previa. Compruebe el separador decimal, el nombre, la unidad y el orden de las variables. Revise los recortes indicados. Si hay un hueco en una curva, mantenga alineados el eje y sus señales. Compruebe la matriz final después de seleccionar las muestras.</p>
` },
  tecnicas: { group: "understand", menu: "Técnicas instrumentales", title: "¿Qué datos puedo explorar?", body: `
  <p class="abertura">El punto de partida es qué mide cada columna. Conocer la técnica ayuda a formular hipótesis sobre la variación observada y decidir si dos curvas son comparables.</p>
  <dl class="fichas">
    <dt>Infrarrojo medio, ATR y Raman</dt><dd>Las columnas pueden representar números de onda o desplazamientos Raman. Compare la forma de las bandas y el fondo. En ATR, el contacto con el cristal puede cambiar la intensidad. En Raman, la fluorescencia puede dominar la primera componente. Examine las curvas brutas y las cargas antes de elegir una corrección.</dd>
    <dt>Infrarrojo cercano (NIR)</dt><dd>En polvos, el tamaño de partícula y la dispersión pueden cambiar el nivel y la amplitud. Si interesa la composición, compare el centrado con <a href="#snv">SNV</a> o <a href="#msc">MSC</a>. Si interesa la granulometría, esa variación puede ser la señal buscada.</dd>
    <dt>UV–Vis</dt><dd>Compare absorbancias en las mismas longitudes de onda y en condiciones comparables de blanco y camino óptico. Si la concentración multiplica todo el espectro, normalizar cada curva puede eliminar la diferencia que se quiere estudiar.</dd>
    <dt>Cromatografía</dt><dd>Una tabla de áreas de picos identificados permite comparar los mismos analitos entre muestras. Para usar cromatogramas completos, compruebe también la alineación de picos. Las mismas mallas temporales pueden ocultar cambios de retención.</dd>
    <dt>Difracción de rayos X y análisis térmico</dt><dd>En DRX, compare intensidades en los mismos ángulos 2θ. En DSC, compare el flujo de calor en las mismas temperaturas y con el mismo programa térmico. Un pico desplazado puede reflejar el material o la adquisición. Consulte el registro experimental para distinguir ambos casos.</dd>
  </dl>
` },
  faixa: { group: "fit", menu: "Intervalo de análisis", title: "¿Qué parte de la señal conviene analizar?", body: `
  <p class="abertura">El intervalo determina qué variables podrán influir en el modelo. Comience por la señal bruta y por lo que el instrumento mide de manera fiable.</p>
  <ol><li><strong>Localice la información.</strong> Compare las bandas de interés entre muestras y réplicas. Busque saturación, bordes ruidosos y regiones afectadas por el soporte o el disolvente.</li><li><strong>Elija y compruebe el intervalo.</strong> En la etapa de intervalo, arrastre en el gráfico o introduzca los límites. Compruebe la unidad y el tramo sombreado. Se aplica el mismo intervalo a todas las curvas antes del tratamiento.</li><li><strong>Registre el motivo.</strong> Compare el intervalo completo y el recorte en los datos de desarrollo. Elegir el intervalo al observar la separación del lote externo compromete su independencia como prueba.</li></ol>
  <div class="nota"><strong>Ejemplo de las tintas azules</strong><p>Lopes y colaboradores midieron mediante ATR la tinta depositada en papel. En un experimento así, pregunte qué bandas también aparecen en el papel sin tinta. Medir el soporte ayuda a determinar qué diferencias se deben a la tinta.</p></div>
  <p>En una tabla de propiedades, seleccione pH, densidad o acidez según el significado de cada columna durante la importación. Derivar a lo largo de esa lista produciría un resultado dependiente del orden de las columnas.</p>
` },
  preparo: { group: "fit", menu: "Elección del preprocesamiento", title: "¿Qué debe conservar el tratamiento?", body: `
  <p class="abertura">Si dos muestras solo difieren en intensidad, ¿esa diferencia importa para el experimento? Responder a esa pregunta ayuda más que elegir un método solo por el nombre de la técnica.</p>
  <dl class="fichas">
    <dt>Comparar desviaciones respecto al perfil medio</dt><dd>El <a href="#centrar">centrado en la media</a> resta a cada columna la media de entrenamiento. Si una banda tiene media 10, una lectura de 12 pasa a +2. La PCA centra internamente incluso con una secuencia de tratamientos vacía.</dd>
    <dt>Comparar propiedades con escalas distintas</dt><dd>El <a href="#auto">autoescalado</a> también divide la columna por su desviación estándar de entrenamiento. Una diferencia de dos unidades pasa a 0,5 si esa desviación vale 4. Compruebe que la dispersión de las variables pequeñas supere el ruido antes de darles el mismo peso inicial.</dd>
    <dt>Comparar formas de curvas</dt><dd>La <a href="#media">normalización por la media</a> divide cada curva por su propia media. La <a href="#snv">SNV</a> resta la media de la curva y divide por su desviación estándar. Ambas trabajan sobre la fila. El autoescalado usa valores entre muestras en la columna.</dd>
    <dt>Investigar fondo o ruido</dt><dd>Examine el fondo antes de elegir <a href="#baseline_pontos">puntos de la línea de base</a>. Con la <a href="#savgol">derivada de Savitzky–Golay</a>, compare la ventana con la anchura de las bandas y revise los bordes. Derivar puede amplificar el ruido.</dd>
  </dl>
  <h2>El orden cambia el resultado</h2><p>Para dividir por la intensidad media original y después derivar, normalice primero. La media de una derivada puede acercarse a cero. Lea los pasos de arriba abajo y examine la salida de cada uno. En validación y proyección externa, las medias por columna, las escalas y la referencia de MSC proceden del entrenamiento.</p>
` },
  componentes: { group: "fit", menu: "Componentes y validación", title: "¿Cuántas componentes conviene conservar?", body: `
  <p class="abertura">Una componente explica una fracción de la variación de X en el intervalo y la escala elegidos. Un porcentaje alto puede describir un fondo instrumental. Una componente pequeña puede revelar una banda reproducible.</p>
  <h2>Lea las curvas en conjunto</h2><p>La varianza individual muestra cuánto aporta cada componente. La acumulada suma esos aportes. Observe dónde disminuye la ganancia y examine las cargas, las muestras y los residuos. Retener más componentes permite mantener o reducir el error de reconstrucción en entrenamiento. Esa ganancia por sí sola no mide la generalización.</p>
  <h2>Cómo realiza la validación cruzada el banco local</h2><ol><li>Divida las muestras en entrenamiento y validación. Si hay réplicas, defina grupos que mantengan junta cada unidad experimental. La opción de agrupar utiliza las etiquetas de clase indicadas.</li><li>El entrenamiento define el modelo y los parámetros compartidos de preprocesamiento. En cada muestra de validación ya procesada, se oculta un bloque de variables y se estiman las puntuaciones con las posiciones restantes. Se repite para los demás bloques.</li><li>El RMSECV resume los errores de los bloques ocultos. Se sugiere el menor número de componentes cuyo error medio queda a un error estándar o menos del mínimo. Compare la sugerencia con la interpretación química.</li></ol>
  <div class="nota"><strong>¿Qué mide el error?</strong><p>El error se mide en el espacio procesado. Los tratamientos por curva pueden usar la curva completa antes de ocultar el bloque. En tablas, el orden de las columnas determina qué medidas se ocultan juntas. Para evaluar las decisiones de intervalo, tratamiento y componentes, reserve muestras independientes desde el inicio.</p></div>
` },
  graficos: { group: "explore", menu: "Puntuaciones, cargas y varianza", title: "¿Cómo leer los gráficos en conjunto?", body: `
  <p class="abertura">Comience con dos muestras separadas en las puntuaciones. Identifique en qué componente difieren, consulte sus cargas y vuelva a las medidas originales.</p>
  <dl class="fichas">
    <dt>Puntuaciones · ¿Qué muestras se parecen?</dt><dd>Cada punto es una muestra proyectada en las componentes mostradas. Los puntos cercanos pueden diferir en otra componente o en el residuo. Cambie los ejes y compare las etiquetas con el orden de adquisición y el lote. Una separación visual sugiere una hipótesis para investigar.</dd>
    <dt>Cargas · ¿Qué medidas acompañan esa diferencia?</dt><dd>La carga es el peso de la variable en la dirección elegida. Una puntuación positiva y una carga positiva aportan un término positivo a la reconstrucción respecto a la media. Las puntuaciones y cargas de una misma componente pueden cambiar de signo a la vez y conservar la reconstrucción.</dd>
    <dt>Biplot · ¿Cómo leer las flechas?</dt><dd>En tablas de hasta 12 variables y con dos componentes retenidas de varianza positiva, el banco local combina puntos y flechas. Sobre una misma flecha, compare la proyección de dos muestras. La que queda más lejos en esa dirección tiene un valor reconstruido mayor de esa variable en el plano. El gráfico usa escalado simétrico para muestras y variables.</dd>
    <dt>Varianza por posición · ¿Dónde se representa la curva?</dt><dd>El grosor de cada área muestra el porcentaje de varianza <em>en esa posición</em> capturado por la componente. La suma es la fracción capturada por las componentes elegidas. Las posiciones constantes quedan en blanco. La varianza explicada resume la matriz completa.</dd>
    <dt>Mapa de calor · ¿En qué componente destaca cada muestra?</dt><dd>Cada columna muestra las puntuaciones en unidades de desviación estándar de la propia componente. Busque una fila de alto contraste, elija la muestra y revise su medida bruta y el residuo.</dd>
  </dl>
  <div class="nota"><strong>Una lectura del estudio de bolígrafos</strong><p>Tras derivar los espectros de tinta, las dos primeras componentes capturaron el 72,11 % de la varianza y los modelos de bolígrafo se separaron mejor en las puntuaciones. Los autores encontraron una representación más fácil de interpretar a pesar del menor porcentaje acumulado. Identificar un bolígrafo desconocido aún exigiría evaluar la decisión en muestras independientes.</p></div>
` },
  diagnosticos: { group: "explore", menu: "Reconstrucción y diagnósticos", title: "¿Qué distingue a una muestra?", body: `
  <p class="abertura">Una curva puede seguir el patrón conocido con una intensidad inusual o contener una banda que el modelo reconstruye mal. Los diagnósticos ayudan a distinguir ambas situaciones.</p>
  <dl class="fichas"><dt>T² de Hotelling · Posición dentro del modelo</dt><dd>Suma las puntuaciones al cuadrado divididas por las varianzas de sus respectivas componentes retenidas. Aumenta cuando la muestra se aleja del centro respecto a la dispersión aprendida en esas direcciones.</dd>
  <dt>Q residual · Variación que queda fuera</dt><dd>Reste la reconstrucción del valor observado en cada variable procesada. Q suma los cuadrados de las desviaciones. El RMSE por muestra es √(Q / número de variables). El gráfico de residuos indica en qué bandas o propiedades se concentra el error.</dd></dl>
  <div class="nota"><strong>Pruebe con dos bandas</strong><p>Un cambio exactamente a lo largo de PC1 puede elevar T² y dejar Q en cero. Un cambio perpendicular puede dejar la puntuación en el centro y producir un Q alto. Alterne las muestras en el <a href="#modelo">ejemplo de proyección</a>.</p></div>
  <h2>Cómo leer la referencia del 95 %</h2><p>En Explorar, la elipse global en 2D describe las puntuaciones de ajuste en las dos componentes elegidas. Los límites de Q y T² son individuales y dependen de supuestos como la independencia y una distribución de referencia adecuada. Un punto fuera merece investigar la recogida, la medida y la química. Antes de excluir una muestra, documente el motivo y compare las revisiones.</p>
` },
  externas: { group: "explore", menu: "Aplicación a un lote nuevo", title: "¿El lote nuevo sigue el modelo?", body: `
  <p class="abertura">Congele la revisión de referencia. Cada muestra externa recibe el intervalo y el tratamiento de esa revisión y se proyecta en las direcciones ya definidas en la calibración.</p>
  <ol><li><strong>Compruebe la comparabilidad.</strong> Verifique la técnica, las unidades, la identidad y el orden de las variables. En curvas, compruebe también la malla del eje. Importe el lote y añada muestras y clases si lo desea.</li><li><strong>Lea la proyección.</strong> Compare las muestras externas y de calibración en los mismos ejes. En Aplicar, la elipse en 2D y el elipsoide en 3D usan la referencia predictiva para una nueva observación en las componentes mostradas, cuando es estimable.</li><li><strong>Investigue la desviación.</strong> Elija una muestra, compruebe la señal bruta y localice los residuos en la escala procesada. Un punto dentro de la elipse puede tener Q alto por una banda que no estaba en la calibración.</li></ol>
  <h2>¿Qué resume la tabla del lote?</h2><p>El RMSE de X mide el error de reconstrucción en las variables procesadas. El R²X del lote compara la suma de residuos cuadrados con la suma de desviaciones cuadradas respecto al centro de calibración. Si la segunda suma es cero, el índice no está disponible. El RMSECV, cuando está disponible, procede de la validación cruzada del modelo de referencia. Estas medidas describen X y no cuantifican el error de predicción de una concentración Y.</p>
` },
  leituras: { group: "explore", menu: "Referencias", title: "Referencias", body: `
  <ul>
    <li>Rasmus Bro y Age K. Smilde. <a href="https://doi.org/10.1039/C3AY41907J"><em lang="en">Principal component analysis</em></a>. Analytical Methods, 2014, vol. 6.</li>
    <li>Rosylane E. C. Lopes y colaboradores. <em lang="pt-BR">Aplicação da Análise por Componentes Principais (PCA) na identificação de marcas de canetas esferográficas</em>. XV ENEQ, 2010.</li>
    <li>Renato Lajarim Carneiro. <em lang="pt-BR">Quimiometria II — Análise multivariada de dados químicos</em>. UFSCar, 2024.</li>
    <li>Barry K. Lavine y Jerome Workman Jr. <a href="https://doi.org/10.1021/ac303193j"><em lang="en">Chemometrics</em></a>. Analytical Chemistry, 2013, vol. 85.</li>
  </ul>
` },
};

export const methods = {
  abs: { group: "transforms", title: "Valor absoluto",
    principle: "Sustituye cada valor y por |y|. Por ejemplo, −3 pasa a 3. Úselo si el signo carece de significado analítico.",
    application: "Recuperar la magnitud de una respuesta bipolar",
    reading: "Suponga que interesa la magnitud de una corriente. Un lóbulo de entrada cruza el cero. El tramo negativo se pliega hacia arriba y el cero queda fijo.",
    caution: "Las señales +2 y −2 pasan a valer 2. Si la polaridad identifica el sentido de una reacción, esa información desaparece.",
    parameters: [],
  },
  log10: { group: "transforms", title: "Log10",
    principle: "Aplica log10(y) a cada valor. 10 pasa a 1 y 100 a 2. Exige valores estrictamente positivos. El procedimiento no añade constantes.",
    application: "Comparar cambios en órdenes de magnitud",
    reading: "Duplicar de 10 a 20 produce la misma diferencia logarítmica que pasar de 100 a 200. Observe la compresión de los picos más altos.",
    caution: "Los valores próximos a cero quedan muy separados en la escala logarítmica. Compruebe los límites de detección.",
    parameters: [],
  },
  raiz: { group: "transforms", title: "Raíz cuadrada",
    principle: "Aplica √y a valores no negativos. Puede reducir el peso relativo de los valores grandes. Por ejemplo, 9 pasa a 3.",
    application: "Comprimir picos altos en datos de recuento",
    reading: "Considere un detector cuya varianza crece con el recuento. La raíz puede reducir esa dependencia. Compare el pico más alto con el fondo en ambos gráficos.",
    caution: "La raíz admite el cero. Ante valores negativos tras restar el blanco, investigue el blanco y el modelo de ruido.",
    parameters: [],
  },
  baseline_pontos: { group: "filtering", title: "Línea de base · puntos de anclaje",
    principle: "Resta una línea de base lineal por tramos a partir de la señal interpolada en las posiciones X elegidas. Fuera de los anclajes extremos, la base permanece constante. Elija posiciones representativas del fondo.",
    application: "Retirar un fondo definido por regiones de referencia",
    reading: "Elija coordenadas en las que se espera solo fondo. En este ejemplo los extremos son los anclajes y pasan a cero.",
    caution: "Un anclaje en el máximo de una banda resta parte de la señal analítica. Compruebe los anclajes en todas las muestras.",
    parameters: [["Posiciones X", "Extremos del eje", "Separe las posiciones con punto y coma. Admite coma o punto decimal. Deben ser distintas y estar dentro del intervalo. Sin eje físico, utilice índices. El campo vacío usa los extremos."]],
  },
  baseline_asls: { group: "filtering", title: "Línea de base · AsLS",
    principle: "Los mínimos cuadrados asimétricos ajustan y restan una base suave por muestra. La penalización de segundas diferencias usa las posiciones de los puntos. λ controla la suavidad y p distingue los picos de la base.",
    application: "Estimar el fondo suave bajo bandas positivas",
    reading: "El fondo puede subir a lo largo del eje mientras los picos son locales. Compare la región entre los picos antes y después de restar la base.",
    caution: "Una base demasiado flexible puede seguir bandas anchas. Compare con el espectro bruto y compruebe los avisos de convergencia.",
    parameters: [["Suavidad λ", 100000, "Un λ mayor produce una base más lisa. Intervalo permitido: 0,000001 a un billón (10¹²)."], ["Asimetría p", 0.01, "Entre 0 y 1, excluidos los extremos. Un p pequeño favorece una base bajo picos positivos. Un p cercano a 1 favorece picos negativos."], ["Máximo de iteraciones", 20, "Límite de refinamiento por muestra. Puede aumentarlo hasta 100 cuando sea necesario."]],
  },
  detrend: { group: "filtering", title: "Eliminación de tendencia polinómica",
    principle: "Ajusta y resta un polinomio en X por muestra. El grado 0 elimina el nivel, el grado 1 elimina una recta y el grado 2 también elimina curvatura.",
    application: "Eliminar una tendencia a lo largo del eje",
    reading: "Una deriva lineal del detector inclina toda la curva. Ajuste una recta a todas las posiciones y reste los valores ajustados. El ejemplo usa grado 1.",
    caution: "Los picos anchos influyen en el ajuste. Un grado alto puede absorber señales químicas que cambian lentamente.",
    parameters: [["Grado", 1, "Entero de 0 a 5 y menor que el número de variables. El ajuste utiliza todos los puntos del intervalo."]],
  },
  savgol: { group: "filtering", title: "Derivada de Savitzky–Golay",
    principle: "Deriva la curva con un polinomio local. Elimina cambios constantes de nivel y puede amplificar ruido. Requiere variables ordenadas con vecindad física. Un eje X no uniforme se interpola a una malla uniforme.",
    application: "Resaltar pendientes y hombros de bandas",
    reading: "La primera derivada produce un lóbulo positivo en la subida y uno negativo en la bajada. Cerca del máximo de una banda aislada aparece un cruce por cero.",
    caution: "La unidad pasa a ser señal por unidad del eje elevada al orden. Compare la ventana con la anchura de la banda y compruebe los bordes.",
    parameters: [["Orden de la derivada", 1, "Primera, segunda o tercera derivada. El grado del polinomio debe ser al menos igual al orden."], ["Ventana impar", 15, "Número de puntos de cada ajuste local. Debe caber en el intervalo elegido. Una ventana mayor puede borrar picos estrechos."], ["Grado del polinomio", 2, "Entero menor que la ventana y al menos igual al orden de la derivada."]],
  },
  suavizar_savgol: { group: "filtering", title: "Suavizado de Savitzky–Golay",
    principle: "Suaviza cada curva mediante ajustes polinómicos locales sobre variables ordenadas. Un X no uniforme se interpola a una malla uniforme con el mismo número de puntos.",
    application: "Reducir oscilaciones rápidas del detector",
    reading: "Un polinomio local estima la señal en el centro de la ventana. Compare las oscilaciones pequeñas y la altura y anchura de los picos antes y después.",
    caution: "Una ventana más ancha puede aplanar o fusionar bandas. La vecindad de las variables debe tener significado físico.",
    parameters: [["Ventana impar", 15, "Entre 3 y el número de puntos disponibles. Aumentarla puede distorsionar picos estrechos."], ["Grado del polinomio", 2, "Entero entre 0 y uno menos que la longitud de la ventana. El grado 2 ajusta parábolas locales."]],
  },
  media: { group: "normalize", title: "Normalización por la media",
    principle: "Divide cada muestra por su propia media en la etapa actual. Los valores 2, 4 y 6 se convierten en 0,5, 1 y 1,5.",
    application: "Comparar el perfil relativo de cada curva",
    reading: "Distintas ganancias pueden conservar las proporciones entre bandas. Dividir cada fila por su media aproxima los perfiles. Una intensidad igual al doble de la media pasa a 2.",
    caution: "Se pierde la intensidad absoluta. Una derivada puede tener media cercana a cero. Normalice antes de derivar para usar la media original.",
    parameters: [],
  },
  minmax: { group: "normalize", title: "Normalización 0–1",
    principle: "Por muestra, calcula (y − mínimo) / (máximo − mínimo). El mínimo pasa a 0 y el máximo a 1. Las muestras constantes quedan excluidas.",
    application: "Situar las curvas entre extremos comunes",
    reading: "En una curva con mínimo 2 y máximo 6, el valor 4 pasa a 0,5. Compare las posiciones y proporciones internas de los picos.",
    caution: "Un pico espurio puede determinar el máximo y comprimir las demás intensidades.",
    parameters: [],
  },
  normalizar: { group: "normalize", title: "Normalización · norma o área",
    principle: "Divide cada muestra por un divisor. L2 usa √Σy², L1 usa Σ|y|, el máximo usa max|y| y el área usa la integral trapezoidal de |y| en X. Se conserva el signo y se rechazan divisores cercanos a cero.",
    application: "Comparar curvas de igual norma",
    reading: "Con L2, cada espectro se convierte en un vector de longitud unitaria. Compare la forma cuando cambia la cantidad total de material. Con el área, la integral absoluta pasa a 1.",
    caution: "La banda dominante también puede dominar el divisor. Una diferencia global de concentración puede desaparecer.",
    parameters: [["Divisor", "Norma L2", "L2 da longitud euclidiana 1. L1 da suma de módulos 1. El máximo da max|y| = 1. El área usa la separación física o las posiciones de las variables."]],
  },
  snv: { group: "normalize", title: "SNV",
    principle: "La variable normal estándar resta la media de cada curva y divide por su desviación estándar muestral (n−1). Requiere al menos dos variables y una curva no constante.",
    application: "Reducir diferencias de nivel y ganancia entre espectros",
    reading: "La dispersión en polvos puede desplazar y estirar el espectro. Cada muestra usa su propio centro y dispersión. Compare el fondo y el contraste de bandas a la salida.",
    caution: "Todo el intervalo seleccionado influye en la estimación. Una banda intensa y variable puede modificar el resto del espectro corregido.",
    parameters: [],
  },
  msc: { group: "normalize", title: "MSC · referencia media",
    principle: "La corrección de dispersión multiplicativa ajusta y = a + b × referencia y devuelve (y − a) / b. La referencia es la curva media de entrenamiento en esa etapa. Se rechazan referencias constantes o pendientes próximas a cero.",
    application: "Corregir desplazamiento y ganancia respecto a un espectro de referencia",
    reading: "La regresión de cada muestra sobre la referencia estima el desplazamiento aditivo y la ganancia multiplicativa. Los perfiles de forma similar se acercan tras la corrección.",
    caution: "Las mezclas con bandas distintas pueden ajustarse mal. Durante la validación, reutilice la referencia del entrenamiento.",
    parameters: [],
  },
  centrar: { group: "scaling", title: "Centrado en la media",
    principle: "Resta de cada columna la media de las muestras de entrenamiento. La PCA centra internamente aunque no se añada esta etapa.",
    application: "Interpretar desviaciones respecto al perfil medio",
    reading: "En una posición con media 10, una intensidad de 12 pasa a +2. Las curvas de salida se distribuyen alrededor de cero en cada posición.",
    caution: "Se conservan las unidades originales. Las variables con gran varianza absoluta pueden dominar las primeras componentes.",
    parameters: [],
  },
  mediana: { group: "scaling", title: "Centrado en la mediana",
    principle: "Resta de cada variable la mediana de entrenamiento. La mediana es menos sensible a valores extremos que la media.",
    application: "Comparar muestras con el perfil mediano",
    reading: "En cada posición, reste el valor central ordenado. Con tres muestras, la intensidad intermedia en cada posición pasa a cero.",
    caution: "El centrado interno de la PCA cancela una simple traslación por columna. Por sí solo, el centrado en la mediana no hace robusta esta PCA.",
    parameters: [],
  },
  auto: { group: "scaling", title: "Autoescalado",
    principle: "Por variable, resta la media de entrenamiento y divide por la desviación estándar muestral (n−1). Las variables constantes usan escala 1.",
    application: "Equilibrar variables medidas en distintas escalas",
    reading: "Las desviaciones en medidas de masa y concentración se expresan en desviaciones estándar de su propia variable. Compare la dispersión entre curvas en regiones de mayor y menor intensidad.",
    caution: "Las variables poco reproducibles también pueden ganar peso. Compruebe la repetibilidad, los blancos y las columnas casi constantes.",
    parameters: [],
  },
  pareto: { group: "scaling", title: "Escalado de Pareto",
    principle: "Calcula (y − media) / √s por variable, donde s es la desviación estándar muestral de entrenamiento. Las variables constantes usan escala 1.",
    application: "Moderar el peso de variables con mayor dispersión",
    reading: "Dividir por la raíz de la desviación estándar reduce diferencias de dispersión sin igualarlas. Compare con el centrado y el autoescalado.",
    caution: "El peso sigue dependiendo de las unidades. Cambiar la unidad de una columna puede alterar las puntuaciones.",
    parameters: [],
  },
  vast: { group: "scaling", title: "Escalado VAST",
    principle: "Calcula (y − media) × media / s² por variable con el entrenamiento. Aplíquelo antes de centrar. Requiere medias positivas en variables no constantes. Las constantes usan escala 1.",
    application: "Dar más peso a variables relativamente estables",
    reading: "Una variable con media alta y poca desviación relativa gana peso. Compare la dispersión del fondo positivo con la dispersión cerca de los picos variables.",
    caution: "Las estimaciones pequeñas de varianza pueden ser inestables. Compruebe la estabilidad con réplicas independientes antes de interpretar los pesos.",
    parameters: [],
  },
  nivel: { group: "scaling", title: "Escalado por nivel · media",
    principle: "Calcula (y − media) / media por variable a partir del entrenamiento. Se rechazan medias próximas a cero. Una media negativa invierte el signo.",
    application: "Expresar variaciones como fracciones del nivel medio",
    reading: "Con media 100, un valor 110 pasa a 0,10. Un aumento del 10 % en otra columna positiva tiene igual interpretación aunque la intensidad original sea menor.",
    caution: "Las medias próximas a cero vuelven inestable el cociente. Compruebe si el origen de la escala permite interpretar el cambio relativo.",
    parameters: [],
  },
  escala_amplitude: { group: "scaling", title: "Escalado por amplitud · variable",
    principle: "Calcula (y − media) / (máximo − mínimo) entre muestras de entrenamiento por variable. Las variables constantes usan escala 1.",
    application: "Expresar diferencias como fracciones de la amplitud observada",
    reading: "Compare mínimo y máximo entre muestras para cada variable. Tras centrar y escalar, la distancia entre ambos pasa a 1 en cada columna no constante.",
    caution: "Una muestra extrema puede determinar la escala de toda la columna. La amplitud depende de qué muestras se usaron en el entrenamiento.",
    parameters: [],
  },
};

export const projection = {
  title: "Una componente, dos medidas",
  description: "Tres muestras de referencia dieron intensidades (1, 2), (2, 4) y (3, 6) en dos bandas. La recta de PC1 pasa por la media (2, 4) y recoge toda la variación de esas muestras.",
  choose: "Compare una muestra nueva",
  profile: "Las dos bandas aumentan juntas",
  deviation: "Una banda sube y la otra baja",
};

export const methodNotes = {
  curves: "Tres curvas sintéticas comparten un eje ordenado y presentan variaciones de fondo, intensidad y ruido. Compare la misma muestra en los dos gráficos y compruebe los valores del eje vertical en cada uno.",
  sequenceTitle: "Cómo combinar etapas",
  sequence: "Cada etapa recibe la salida de la anterior. Para dividir por la intensidad media original y después derivar, normalice primero. La media de la derivada puede acercarse a cero. Los métodos por muestra operan a lo largo de la fila. El centrado y el escalado por variable comparan las filas de cada columna. En validación, las referencias, centros y escalas entre muestras se estiman en el entrenamiento.",
};
