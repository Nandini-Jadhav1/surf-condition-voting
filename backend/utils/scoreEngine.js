function calculateScore(reports) {
  if (reports.length === 0) return null;

  let totalWeight = 0;
  let weightedSum = 0;

  reports.forEach(report => {
    const hoursOld = (Date.now() - new Date(report.createdAt)) / (1000 * 60 * 60);
    const weight = Math.exp(-hoursOld / 2); // fresh = 1.0, 2hrs = 0.37, 6hrs = 0.05
    weightedSum += report.rating * weight;
    totalWeight += weight;
  });

  return (weightedSum / totalWeight).toFixed(1);
}

module.exports = calculateScore;