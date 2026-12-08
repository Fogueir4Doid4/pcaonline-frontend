export const groups = {
  understand: "Understanding PCA",
  fit: "Preparing and fitting",
  explore: "Exploring and applying",
  transforms: "Transformations",
  filtering: "Filtering and baseline correction",
  normalize: "Normalization",
  scaling: "Scaling and centering",
};

export const chapters = {
  modelo: { group: "understand", menu: "The PCA model", title: "What does PCA see in the samples?", body: `
  <p class="abertura">When several measurements change together, a principal component can summarize that movement. Each sample gets a position along the direction, called a <em>score</em>. The weights that define the direction are the <em>loadings</em>.</p>
  <div data-projection-example></div>
  <h2>Why keep more than one PC?</h2>
  <p>PCA is an unsupervised exploratory analysis. It finds directions from the measurements without using class labels as a response. PC1 follows the direction of greatest variance in the prepared data. PC2 is perpendicular to PC1 and captures the largest remaining variance. Keeping a few PCs reconstructs part of the measurements. What remains is the residual, which can contain both noise and chemical structure.</p>
  <details class="equacao"><summary>How do scores and loadings reconstruct a measurement?</summary><p>Start with the training mean of the variable. For each retained PC, multiply the sample score by the variable loading and add the term to the mean. The residual is the processed measurement minus its reconstruction. In the example, mean intensities are 2 for band A and 4 for band B. A sample with a score of zero is reconstructed as (2, 4).</p></details>
  <p>In the local workbench, select a sample in the scores plot and compare the observed data with its reconstruction. To prepare your own data, start by <a href="#dados">organizing the matrix</a>.</p>
` },
  dados: { group: "understand", menu: "Samples and variables", title: "What goes into the matrix?", body: `
  <p class="abertura">Each row is one sample. Each column holds the same measurement across all samples. This is the X matrix supplied to PCA after import.</p>
  <h2>One curve per sample</h2><p>If a file has a wavelength column and three absorbance columns, choose <strong>Data in columns</strong>. Set wavelength as the X-axis and the three absorbances as Y signals. The resulting matrix has three rows. Y in the file is the instrument measurement. PCA can be fitted without a reference concentration.</p>
  <h2>One row per sample</h2><p>A wine table can have columns for pH, ethanol, and acidity. Choose <strong>Data in rows</strong> and mark these properties as variables. Keep names, batches, and replicates as identifiers. With no physical axis, positions 1, 2, and 3 identify the columns. The distance between these positions has no chemical meaning.</p>
  <div class="nota"><strong>One sample or three?</strong><p>Three measurements of the same sample help assess repeatability. To evaluate performance on a different sample, keep those measurements together in the validation split. Record the experimental unit before assigning groups.</p></div>
  <h2>Before confirming</h2><p>Compare a known measurement with the preview. Check the decimal separator, name, unit, and variable order. Review any reported cuts. If there is a gap in a curve, keep the axis positions and corresponding signals aligned. Check the final matrix after selecting the samples.</p>
` },
  tecnicas: { group: "understand", menu: "Instrumental techniques", title: "What data can I explore?", body: `
  <p class="abertura">Start from what each column measures. Knowing the technique helps you form hypotheses about the observed variation and decide if two curves are comparable.</p>
  <dl class="fichas">
    <dt>Mid-infrared, ATR, and Raman</dt><dd>Columns can represent wavenumbers or Raman shifts. Compare band shape and background. Crystal contact can change ATR intensity. Fluorescence background can dominate the first PC in Raman. Inspect raw curves and loadings before choosing a correction.</dd>
    <dt>Near-infrared (NIR)</dt><dd>Particle size and scattering can change signal level and amplitude in powders. If composition is the focus, compare mean-centering with <a href="#snv">SNV</a> or <a href="#msc">MSC</a>. If particle size is the focus, this variation may be the signal you seek.</dd>
    <dt>UV–Vis</dt><dd>Compare absorbance at the same wavelengths under comparable blank and optical path conditions. If concentration multiplies the entire spectrum, normalizing each curve can remove the difference you want to study.</dd>
    <dt>Chromatography</dt><dd>A table of identified peak areas lets you compare the same analytes across samples. To use full chromatograms, check peak alignment too. Equal time grids can hide retention shifts.</dd>
    <dt>X-ray diffraction and thermal analysis</dt><dd>In XRD, compare intensity at the same 2θ angles. In DSC, compare heat flow at the same temperatures and under the same thermal program. A shifted peak can reflect a material difference or an acquisition difference. Check the experimental record to distinguish them.</dd>
  </dl>
` },
  faixa: { group: "fit", menu: "Analysis range", title: "Which part of the signal should I analyze?", body: `
  <p class="abertura">The range determines which variables can influence the model. Start with the raw signal and what the instrument measures reliably.</p>
  <ol><li><strong>Find the information.</strong> Compare bands of interest across samples and replicates. Look for saturation, noisy edges, and regions affected by the substrate or solvent.</li><li><strong>Choose and check the interval.</strong> In the Range step, drag on the plot or enter the limits. Check the unit and shaded interval. The same interval is applied to every curve before preprocessing.</li><li><strong>Record the reason.</strong> Compare the full range and the selected interval on development data. Choosing a range based on separation in the external batch compromises its independence as a test.</li></ol>
  <div class="nota"><strong>Blue ink example</strong><p>Lopes et al. used ATR to measure ink deposited on paper. In this experiment, ask which bands also appear on blank paper. Measuring the substrate helps determine which differences can be attributed to the ink.</p></div>
  <p>In a property table, select pH, density, or acidity by the meaning of each column during import. Taking a derivative across this list would make the result depend on column order.</p>
` },
  preparo: { group: "fit", menu: "Choosing preprocessing", title: "What should preprocessing preserve?", body: `
  <p class="abertura">If two samples differ only in intensity, does that difference matter to the experiment? Answering that question helps more than choosing a method from the instrument name alone.</p>
  <dl class="fichas">
    <dt>Compare deviations from the mean profile</dt><dd><a href="#centrar">Mean-centering</a> subtracts the training mean from each column. If a band has a mean of 10, a reading of 12 becomes +2. The workbench PCA centers columns internally even with an empty pipeline.</dd>
    <dt>Compare properties on different scales</dt><dd><a href="#auto">Autoscaling</a> also divides the column by its training standard deviation. A two-unit difference becomes 0.5 when that deviation is 4. Check whether low-variance variables have enough dispersion above noise before giving them the same initial weight.</dd>
    <dt>Compare curve shapes</dt><dd><a href="#media">Mean normalization</a> divides each curve by its own mean. <a href="#snv">SNV</a> subtracts each curve's own mean and divides by its standard deviation. Both work across a row. Autoscaling uses measurements across samples within each column.</dd>
    <dt>Investigate background or noise</dt><dd>Inspect the background before choosing <a href="#baseline_pontos">baseline anchors</a>. With the <a href="#savgol">Savitzky–Golay derivative</a>, compare the window with the width of the bands and inspect the edges. Differentiation can amplify noise.</dd>
  </dl>
  <h2>Order changes the result</h2><p>To divide by the original mean intensity and then differentiate, normalize first. A derivative can have a mean near zero. Read the pipeline from top to bottom and inspect the output at each step. In validation and external projection, column means, scales, and the MSC reference come from training.</p>
` },
  componentes: { group: "fit", menu: "Components and validation", title: "How many components should I keep?", body: `
  <p class="abertura">A PC explains a fraction of the variation in X at the chosen range and scale. A large percentage can describe an instrumental background. A small PC can reveal a reproducible band.</p>
  <h2>Read the curves together</h2><p>Individual variance shows how much each PC adds. Cumulative variance sums those contributions. Look for diminishing gains and inspect the loadings, samples, and residuals. Retaining more PCs can only preserve or reduce training reconstruction error. That improvement alone does not measure generalization.</p>
  <h2>How the local workbench performs cross-validation</h2><ol><li>Split samples into training and validation sets. With replicates, configure grouping so that each experimental unit stays together. The grouping option uses the supplied class labels.</li><li>The training set determines the model and shared preprocessing parameters. In each processed validation sample, the workbench hides a block of variables and estimates the scores from the remaining positions. It repeats this for the other blocks.</li><li>RMSECV summarizes the errors in the held-out blocks. The suggested number is the fewest PCs with a mean error within one standard error of the minimum mean. Consider that suggestion alongside the chemical interpretation.</li></ol>
  <div class="nota"><strong>What does the error measure?</strong><p>The error is measured in processed space. Per-curve preprocessing can use the whole curve before a block is hidden. In tables, column order determines which measurements are hidden together. To evaluate choices of range, preprocessing, and PCs, set aside independent samples from the start.</p></div>
` },
  graficos: { group: "explore", menu: "Scores, loadings, and variance", title: "How do I read the plots together?", body: `
  <p class="abertura">Start with two samples that separate in the scores plot. Find the PC where they differ, open its loading plot, and go back to the original measurements.</p>
  <dl class="fichas">
    <dt>Scores · Which samples are similar?</dt><dd>Each point is a sample projected onto the displayed PCs. Nearby points can differ on another PC or in the residual. Change axes and compare the labels with acquisition order and batch. Visual separation suggests a hypothesis to investigate.</dd>
    <dt>Loadings · Which measurements follow that difference?</dt><dd>The loading is the variable's weight in the chosen direction. A positive score and positive loading add a positive contribution to the reconstructed variable relative to the mean. Scores and loadings on the same PC can both reverse sign with the same reconstruction.</dd>
    <dt>Biplot · How do I read the arrows?</dt><dd>For tables of up to 12 variables and two retained PCs with positive variance, the local workbench combines points and arrows. Project two samples onto the same arrow. The sample farther along the arrow has the larger reconstructed value for that variable in the displayed plane. The plot uses symmetric scaling for samples and variables.</dd>
    <dt>Variance by position · Where is the curve represented?</dt><dd>The thickness of each area shows the percentage of variance captured by the PC <em>at that position</em>. The sum is the fraction captured by the selected PCs. Constant positions are blank. The explained-variance plot summarizes the whole matrix.</dd>
    <dt>Heat map · On which PC does each sample stand out?</dt><dd>Each column displays scores in standard deviations of that PC. Find a high-contrast row, select the sample, and check its raw data and residual.</dd>
  </dl>
  <div class="nota"><strong>Interpreting the pen study</strong><p>After differentiating the ink spectra, the first two PCs captured 72.11% of the variance and pen models separated more clearly in the scores. The authors found the representation easier to interpret despite the lower cumulative percentage. Identifying an unknown pen would still require evaluation with independent samples.</p></div>
` },
  diagnosticos: { group: "explore", menu: "Reconstruction and diagnostics", title: "What makes a sample different?", body: `
  <p class="abertura">A curve can follow the known pattern at an unusual intensity or contain a band that the model reconstructs poorly. Diagnostics can help distinguish these cases.</p>
  <dl class="fichas"><dt>Hotelling's T² · Position within the model</dt><dd>Sum the squared scores divided by the respective retained PC variances. T² rises when the sample is far from the center relative to the learned dispersion in those directions.</dd>
  <dt>Q residual · Variation left over</dt><dd>Subtract the reconstruction from each observed processed variable. Q sums the squared deviations. Per-sample RMSE is √(Q / number of variables). The residual plot shows the bands or properties where the error concentrates.</dd></dl>
  <div class="nota"><strong>Try two bands</strong><p>A change exactly along PC1 can raise T² with Q remaining zero. A perpendicular change can leave the score at the center and produce high Q. Compare the samples in the <a href="#modelo">projection example</a>.</p></div>
  <h2>How to read the 95% reference</h2><p>In Explore, the global 2D ellipse describes the training scores on the two selected PCs. The Q and T² limits are individual and depend on assumptions such as independence and a suitable reference distribution. Points outside warrant investigating collection, measurement, and chemistry. Before excluding a sample, document the reason and compare revisions.</p>
` },
  externas: { group: "explore", menu: "Applying to a new batch", title: "Does the new batch follow the model?", body: `
  <p class="abertura">Freeze the reference revision. Each external sample uses that revision's range and preprocessing and is projected onto the directions already defined during calibration.</p>
  <ol><li><strong>Check comparability.</strong> Verify the technique, units, variable identity, and order. For curves, also check the axis grid. Import the batch and optionally add samples and class labels.</li><li><strong>Read the projection.</strong> Compare external samples and calibration samples on the same axes. In Apply, the 2D ellipse and 3D ellipsoid use the predictive reference for a new observation in the displayed PCs, when estimable.</li><li><strong>Investigate deviations.</strong> Choose a sample, check the raw signal, and locate residuals on the processed scale. A point inside the ellipse can have high Q because of a band missing from calibration.</li></ol>
  <h2>What does the batch table summarize?</h2><p>X RMSE measures reconstruction error in the processed variables. Batch R²X compares the sum of squared residuals with the sum of squared deviations from the calibration center. If the latter sum is zero, the index is unavailable. RMSECV, when available, comes from cross-validation of the reference model. These measures describe X and do not quantify prediction error for a concentration Y.</p>
` },
  leituras: { group: "explore", menu: "References", title: "References", body: `
  <ul>
    <li>Rasmus Bro and Age K. Smilde. <a href="https://doi.org/10.1039/C3AY41907J"><em>Principal component analysis</em></a>. Analytical Methods, 2014, vol. 6.</li>
    <li>Rosylane E. C. Lopes et al.. <em lang="pt-BR">Aplicação da Análise por Componentes Principais (PCA) na identificação de marcas de canetas esferográficas</em>. XV ENEQ, 2010.</li>
    <li>Renato Lajarim Carneiro. <em lang="pt-BR">Quimiometria II — Análise multivariada de dados químicos</em>. UFSCar, 2024.</li>
    <li>Barry K. Lavine and Jerome Workman Jr. <a href="https://doi.org/10.1021/ac303193j"><em>Chemometrics</em></a>. Analytical Chemistry, 2013, vol. 85.</li>
  </ul>
` },
};

export const methods = {
  abs: { group: "transforms", title: "Absolute value",
    principle: "Replaces every y with |y|. For example, −3 becomes 3. Use it only if the sign carries no analytical information.",
    application: "Recover the magnitude of a bipolar response",
    reading: "Suppose current magnitude is the measurement of interest. An input lobe crosses zero. The negative segment folds upward, while zero stays fixed.",
    caution: "Signals of +2 and −2 both become 2. If polarity indicates the direction of a reaction, that information is lost.",
    parameters: [],
  },
  log10: { group: "transforms", title: "Log10",
    principle: "Applies log10(y) to each value. 10 becomes 1 and 100 becomes 2. Inputs must be strictly positive. The workbench adds no offset.",
    application: "Compare changes across orders of magnitude",
    reading: "Doubling from 10 to 20 produces the same logarithmic difference as doubling from 100 to 200. Notice how the highest peaks are compressed.",
    caution: "Values near zero spread far apart on the log scale. Check the detection limits.",
    parameters: [],
  },
  raiz: { group: "transforms", title: "Square root",
    principle: "Applies √y to nonnegative values. It can reduce the relative weight of large values. For example, 9 becomes 3.",
    application: "Compress high peaks in count data",
    reading: "Consider a detector whose variance rises with count. The square root can reduce that dependence. Compare the tallest peak with the background in both plots.",
    caution: "Zero is allowed. If blank subtraction produces negative values, investigate the blank and noise model.",
    parameters: [],
  },
  baseline_pontos: { group: "filtering", title: "Baseline · anchor points",
    principle: "Subtracts a piecewise linear baseline through the signal values interpolated at the chosen X positions. The baseline stays flat outside the outer anchors. Select positions that represent background.",
    application: "Remove background defined by reference regions",
    reading: "Choose positions where you expect only background. In the example, the two endpoints become zero after baseline subtraction.",
    caution: "A peak used as an anchor removes part of the analytical signal. Check your anchors in every sample.",
    parameters: [["X positions", "Axis endpoints", "Enter distinct positions within the selected interval, separated by semicolons. Decimal commas or points are accepted. Use variable positions without a physical axis. Blank uses the endpoints."]],
  },
  baseline_asls: { group: "filtering", title: "Baseline · AsLS",
    principle: "Asymmetric least squares subtracts a smooth sample-specific baseline. The second-difference penalty uses point positions. λ controls smoothness and p distinguishes peaks from baseline.",
    application: "Estimate smooth background beneath positive bands",
    reading: "The background can rise along the axis while peaks remain localized. Compare the region between peaks before and after baseline subtraction.",
    caution: "An overly flexible baseline can follow broad bands. Compare against the raw spectrum and check any convergence warning.",
    parameters: [["Smoothness λ", 100000, "Higher λ gives a smoother baseline. Allowed range: 0.000001 to 1 trillion."], ["Asymmetry p", 0.01, "Between 0 and 1, excluding the endpoints. Small p favors a baseline below positive peaks, and values near 1 suit negative peaks."], ["Maximum iterations", 20, "Refinement limit per sample. If needed, increase up to 100."]],
  },
  detrend: { group: "filtering", title: "Polynomial detrending",
    principle: "Fits and subtracts a polynomial in X for each sample. Degree 0 removes the level, degree 1 a line, and degree 2 also removes curvature.",
    application: "Remove a trend along the measurement axis",
    reading: "A linear detector drift tilts the whole curve. Fit a line to all positions and subtract the fitted values. The example uses degree 1.",
    caution: "Broad peaks influence the fit. A high polynomial degree can absorb slowly varying chemical signals.",
    parameters: [["Degree", 1, "Integer from 0 to 5 and smaller than the number of variables. The fit uses all points in the selected interval."]],
  },
  savgol: { group: "filtering", title: "Savitzky–Golay derivative",
    principle: "Differentiates the curve using a local polynomial. It removes constant level shifts and can amplify noise. It requires ordered neighboring variables. A nonuniform X grid is interpolated to a uniform grid first.",
    application: "Highlight slopes and shoulders of bands",
    reading: "The first derivative gives a positive lobe on the rising edge and a negative lobe on the falling edge. An isolated band's maximum is near the zero crossing.",
    caution: "Differentiation changes the unit to signal divided by axis unit raised to the derivative order. Check the window against band width and inspect the edges.",
    parameters: [["Derivative order", 1, "First, second, or third derivative. Polynomial degree must be at least as large as the order."], ["Odd window length", 15, "Number of points for each local fit. The window must fit the selected interval. A larger window can erase narrow peaks."], ["Polynomial degree", 2, "Integer below the window length and at least as large as the derivative order."]],
  },
  suavizar_savgol: { group: "filtering", title: "Savitzky–Golay smoothing",
    principle: "Smooths curves through local polynomial fits on an ordered sequence of variables. A nonuniform X grid is interpolated to a uniform grid with the same number of points.",
    application: "Reduce rapid detector oscillations",
    reading: "A local polynomial estimates the signal at the center of each window. Compare small oscillations and peak heights and widths before and after.",
    caution: "A wider window can flatten or merge bands. Neighboring variables must have a physical meaning.",
    parameters: [["Odd window length", 15, "At least 3 points and at most the number of available points. Increasing it can distort narrow peaks."], ["Polynomial degree", 2, "Integer from 0 to one less than the window length. Degree 2 fits local parabolas."]],
  },
  media: { group: "normalize", title: "Mean normalization",
    principle: "Divides each sample by its own mean at the current step. A curve with values 2, 4, and 6 becomes 0.5, 1, and 1.5.",
    application: "Compare the relative profile of each curve",
    reading: "Measurements with different gains can preserve band proportions. Dividing each row by its own mean brings the profiles closer. Twice the mean becomes 2.",
    caution: "Absolute intensity is lost. A derivative can have a mean near zero. To use the original mean, normalize before differentiating.",
    parameters: [],
  },
  minmax: { group: "normalize", title: "0–1 normalization",
    principle: "For each sample, computes (y − minimum) / (maximum − minimum). The minimum becomes 0 and the maximum becomes 1. Constant samples are ineligible.",
    application: "Give each curve the same endpoints",
    reading: "For a curve with minimum 2 and maximum 6, the value 4 becomes 0.5. Compare peak positions and proportions within each curve.",
    caution: "One spurious peak can determine the maximum and compress all other intensities.",
    parameters: [],
  },
  normalizar: { group: "normalize", title: "Normalization · norm or area",
    principle: "Divides each sample by one divisor. L2 uses √Σy², L1 uses Σ|y|, maximum uses max|y|, and area uses the trapezoidal integral of |y| in X. Near-zero divisors are rejected and the sign is retained.",
    application: "Compare curves of equal norm",
    reading: "With L2, each spectrum becomes a unit-length vector. Compare shapes when total material varies. With area normalization, the absolute integral becomes 1.",
    caution: "A dominant band can dominate the divisor. Global concentration differences can disappear.",
    parameters: [["Divisor", "L2 norm", "L2 sets Euclidean length to 1. L1 sets the sum of absolute values to 1. Maximum sets max|y| to 1. Area uses physical axis spacing or variable positions."]],
  },
  snv: { group: "normalize", title: "SNV",
    principle: "Standard Normal Variate subtracts each curve's mean and divides by its sample standard deviation (n−1). It requires at least two variables and a nonconstant curve.",
    application: "Reduce offset and gain differences across spectra",
    reading: "Scattering in powders can shift and stretch spectra. Each sample uses its own center and spread. Compare the background and band contrast in the result.",
    caution: "All selected positions influence the estimate. A strong variable band can affect the rest of the corrected spectrum.",
    parameters: [],
  },
  msc: { group: "normalize", title: "MSC · mean reference",
    principle: "Multiplicative Scatter Correction fits y = a + b × reference and returns (y − a) / b. The reference is the training mean curve at that step. Constant references and near-zero slopes are rejected.",
    application: "Correct offset and gain against a reference spectrum",
    reading: "Regressing each sample on the reference estimates its additive offset and multiplicative gain. Similarly shaped profiles come closer after correction.",
    caution: "Mixtures with genuinely different bands may fit poorly. In validation, reuse the reference calculated on training data.",
    parameters: [],
  },
  centrar: { group: "scaling", title: "Mean-centering",
    principle: "Subtracts the mean across training samples from each column. PCA centers internally even when this step is absent.",
    application: "Interpret deviations from the mean profile",
    reading: "At a position with mean intensity 10, intensity 12 becomes +2. The output curves are centered on zero at each position.",
    caution: "The original units remain. Variables with high absolute variance can dominate the first components.",
    parameters: [],
  },
  mediana: { group: "scaling", title: "Median-centering",
    principle: "Subtracts the training median from each variable. The median is less sensitive to extremes than the mean.",
    application: "Compare samples with the median profile",
    reading: "Subtract the middle ordered value at each position. With three samples, the middle intensity at each position becomes zero.",
    caution: "Internal PCA centering cancels a simple column shift. Median-centering alone does not make this PCA robust.",
    parameters: [],
  },
  auto: { group: "scaling", title: "Autoscaling",
    principle: "Subtracts the training mean and divides by sample standard deviation (n−1) for each variable. Constant training variables use a scale of 1.",
    application: "Balance variables measured on different scales",
    reading: "Deviations in mass and concentration are expressed in standard deviations of their own variables. Compare the spread across curves in regions of high and low intensity.",
    caution: "Poorly reproducible variables can gain weight too. Check repeatability, blanks, and nearly constant columns.",
    parameters: [],
  },
  pareto: { group: "scaling", title: "Pareto scaling",
    principle: "Computes (y − mean) / √s per variable, with s the sample standard deviation in training. Constant training variables use a scale of 1.",
    application: "Moderate the influence of high-variance variables",
    reading: "Dividing by the square root of the standard deviation reduces differences in spread without equalizing them. Compare with centering and autoscaling.",
    caution: "Weights still depend on units. Changing the unit of one column can change scores.",
    parameters: [],
  },
  vast: { group: "scaling", title: "VAST scaling",
    principle: "Computes (y − mean) × mean / s² per variable using training data. Use before centering. Nonconstant variables need positive means. Constant ones use a scale of 1.",
    application: "Give more weight to relatively stable variables",
    reading: "A variable with a high mean and low relative variation gains weight. Compare the spread in the positive background with the spread near varying peaks.",
    caution: "Small variance estimates can be unstable. Check stability with independent replicates before interpreting weights.",
    parameters: [],
  },
  nivel: { group: "scaling", title: "Level scaling · mean",
    principle: "Computes (y − mean) / mean per variable from training data. Near-zero means are rejected. A negative mean reverses the sign.",
    application: "Express variation as a fraction of the mean level",
    reading: "If a column mean is 100, a value of 110 becomes 0.10. A 10% increase in another positive column has the same interpretation even at a lower original intensity.",
    caution: "Near-zero means make the ratio unstable. Check whether the scale origin makes relative variation meaningful.",
    parameters: [],
  },
  escala_amplitude: { group: "scaling", title: "Range scaling · by variable",
    principle: "Computes (y − mean) / (maximum − minimum) across training samples per variable. Constant training variables use a scale of 1.",
    application: "Express differences as a fraction of the observed range",
    reading: "Compare the minimum and maximum across samples for each variable. After centering and scaling, the distance between them is 1 for each nonconstant column.",
    caution: "One extreme sample can determine the scale of an entire column. The range depends on the samples used for training.",
    parameters: [],
  },
};

export const projection = {
  title: "One component, two measurements",
  description: "Three reference samples had intensities (1, 2), (2, 4), and (3, 6) in two bands. The PC1 line passes through the mean (2, 4) and captures all variation in these three samples.",
  choose: "Compare a new sample",
  profile: "Both bands increase together",
  deviation: "One band rises and the other falls",
};

export const methodNotes = {
  curves: "Three synthetic curves share an ordered axis and vary in background, intensity, and noise. Compare the same sample in both plots and check the vertical axis values in each.",
  sequenceTitle: "How to combine steps",
  sequence: "Each step receives the previous step's output. To divide a curve by the original mean intensity and then differentiate, normalize first. The mean of a derivative can be near zero. Per-sample methods work along a row. Variable-wise centering and scaling compare rows in each column. In validation, references, centers, and scales across samples are estimated from training data.",
};
