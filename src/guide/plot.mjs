const colors = ["#087579", "#a55018", "#604b93"];
const dashes = [[], [7, 4], [2, 3]];

export function plot(canvas, { series, labels, number, xRange, yRange, equalScale = false }) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.font = "12px system-ui, sans-serif";
  const [xMin, xMax] = xRange;
  const [yMin, yMax] = yRange;
  const paddingLeft = Math.max(...yRange.map((tick) => ctx.measureText(number.format(tick)).width)) + 34;
  let left = paddingLeft;
  let top = 12;
  let plotWidth = width - left - 18;
  let plotHeight = height - top - 44;
  if (equalScale) {
    const unit = Math.min(plotWidth / (xMax - xMin), plotHeight / (yMax - yMin));
    const scaledWidth = unit * (xMax - xMin);
    const scaledHeight = unit * (yMax - yMin);
    left += (plotWidth - scaledWidth) / 2;
    top += (plotHeight - scaledHeight) / 2;
    plotWidth = scaledWidth;
    plotHeight = scaledHeight;
  }

  const x = (value) => left + (value - xMin) / (xMax - xMin) * plotWidth;
  const y = (value) => top + (yMax - value) / (yMax - yMin) * plotHeight;
  const bottom = top + plotHeight;
  const right = left + plotWidth;
  ctx.fillStyle = "#36545d";
  ctx.strokeStyle = "#dbe6e9";
  for (let tick = 0; tick <= 4; tick++) {
    const yValue = yMin + (yMax - yMin) * tick / 4;
    const xValue = xMin + (xMax - xMin) * tick / 4;
    ctx.beginPath();
    ctx.moveTo(left, y(yValue));
    ctx.lineTo(right, y(yValue));
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(number.format(yValue), left - 6, y(yValue));
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(number.format(xValue), x(xValue), bottom + 5);
  }
  ctx.strokeStyle = "#7c999e";
  ctx.strokeRect(left, top, plotWidth, plotHeight);
  ctx.fillText(labels.x, left + plotWidth / 2, bottom + 24, width - 10);
  ctx.save();
  ctx.translate(6, top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(labels.y, 0, 0, height - 12);
  ctx.restore();

  for (const { points, color, dash = [], markers } of series) {
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dash);
    if (!markers) {
      ctx.beginPath();
      points.forEach(([a, b], index) => {
        if (index === 0) ctx.moveTo(x(a), y(b));
        else ctx.lineTo(x(a), y(b));
      });
      ctx.stroke();
    } else {
      for (const [a, b] of points) {
        ctx.beginPath();
        if (markers === "diamond") {
          ctx.moveTo(x(a), y(b) - 6);
          ctx.lineTo(x(a) + 6, y(b));
          ctx.lineTo(x(a), y(b) + 6);
          ctx.lineTo(x(a) - 6, y(b));
          ctx.closePath();
        } else {
          ctx.arc(x(a), y(b), 4.5, 0, 2 * Math.PI);
        }
        ctx.fill();
      }
    }
  }
}

export function curveSeries(axis, rows) {
  return rows.map((row, index) => ({
    points: row.map((value, column) => [axis[column], value]),
    color: colors[index],
    dash: dashes[index],
  }));
}

export function projectionSeries(profile) {
  const sample = profile ? [4, 8] : [4, 3];
  const factor = ((sample[0] - 2) + 2 * (sample[1] - 4)) / 5;
  const projection = [2 + factor, 4 + 2 * factor];
  return [
    { points: [[0, 0], [4.5, 9]], color: "#648781" },
    { points: [[1, 2], [2, 4], [3, 6]], color: colors[0], markers: "circle" },
    { points: [projection, sample], color: colors[1], dash: [2, 3] },
    { points: [sample], color: colors[1], markers: "diamond" },
  ];
}
