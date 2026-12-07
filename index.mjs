export function skewRatio(counts) {
  const avg = counts.reduce((a, b) => a + b, 0) / Math.max(1, counts.length);
  return Number((Math.max(...counts) / Math.max(1, avg)).toFixed(3));
}
