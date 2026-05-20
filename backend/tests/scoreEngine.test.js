const calculateScore = require('../utils/scoreEngine');

describe('scoreEngine - time decay formula', () => {

  test('returns null when no reports', () => {
    expect(calculateScore([])).toBe(null);
  });

  test('returns correct score for single fresh report', () => {
    const reports = [{ rating: 8, createdAt: new Date() }];
    const score = calculateScore(reports);
    expect(parseFloat(score)).toBeCloseTo(8, 0);
  });

  test('old report weighs less than fresh report', () => {
    const now = new Date();
    const threeHoursAgo = new Date(now - 3 * 60 * 60 * 1000);
    const reports = [
      { rating: 4,  createdAt: now },
      { rating: 10, createdAt: threeHoursAgo }
    ];
    const score = parseFloat(calculateScore(reports));
    expect(score).toBeLessThan(8);
    expect(score).toBeGreaterThan(4);
  });

  test('two fresh equal reports average correctly', () => {
    const now = new Date();
    const reports = [
      { rating: 6, createdAt: now },
      { rating: 8, createdAt: now }
    ];
    const score = parseFloat(calculateScore(reports));
    expect(score).toBeCloseTo(7, 0);
  });

  test('very old report has almost no effect', () => {
    const now = new Date();
    const sixHoursAgo = new Date(now - 6 * 60 * 60 * 1000);
    const reports = [
      { rating: 9, createdAt: now },
      { rating: 1, createdAt: sixHoursAgo }
    ];
    const score = parseFloat(calculateScore(reports));
    expect(score).toBeGreaterThan(7);
  });

});