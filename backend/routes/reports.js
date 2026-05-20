const router = require('express').Router();
const Report = require('../models/Report');
const Beach  = require('../models/Beach');
const calculateScore = require('../utils/scoreEngine');
const { upload } = require('../utils/cloudinary');

// ── 1. GET /score/:beachId ──────────────────────────────────────────
router.get('/score/:beachId', async (req, res) => {
  try {
    const reports = await Report.find({ beachId: req.params.beachId });
    const score = calculateScore(reports);
    res.json({ score });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── 2. GET /dashboard/stats ─────────────────────────────────────────
router.get('/dashboard/stats', async (req, res) => {
  try {
    const since   = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const reports = await Report.find({ createdAt: { $gte: since } });
    const beaches = await Beach.find();

    const perBeach = {};
    beaches.forEach(b => {
      perBeach[b._id] = { name: b.name, emoji: b.emoji, count: 0, totalRating: 0 };
    });
    reports.forEach(r => {
      if (perBeach[r.beachId]) {
        perBeach[r.beachId].count++;
        perBeach[r.beachId].totalRating += r.rating;
      }
    });

    const hourly = Array.from({ length: 24 }, (_, i) => {
      const hour  = new Date(Date.now() - (23 - i) * 60 * 60 * 1000);
      const label = hour.getHours() + ':00';
      const count = reports.filter(r =>
        new Date(r.createdAt).getHours() === hour.getHours()
      ).length;
      return { hour: label, reports: count };
    });

    const beachStats = Object.values(perBeach)
      .map(b => ({
        ...b,
        avgRating: b.count > 0 ? (b.totalRating / b.count).toFixed(1) : null
      }))
      .sort((a, b) => b.count - a.count);

    res.json({
      totalToday: reports.length,
      mostActive: beachStats[0] || null,
      beachStats,
      hourly
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── 3. POST / (submit report with optional photo) ───────────────────
const getDistanceKm = require('../utils/distance');

router.post('/', upload.single('photo'), async (req, res) => {
  try {
    const { beachId, lat, lng } = req.body;

    // find beach coordinates
    const beach = await Beach.findById(beachId);
    let distanceFromBeach = null;
    let isNearBeach = false;

    if (beach?.coords?.lat && lat && lng) {
      distanceFromBeach = getDistanceKm(
        parseFloat(lat), parseFloat(lng),
        beach.coords.lat, beach.coords.lng
      );
      // allow reports within 10km of beach
      isNearBeach = distanceFromBeach <= 10;

      // BLOCK report if more than 50km away
      if (distanceFromBeach > 50) {
        return res.status(400).json({
          error: `You are ${distanceFromBeach.toFixed(1)}km away from ${beach.name}. You must be near the beach to report.`
        });
      }
    }

    const report = new Report({
      ...req.body,
      rating: Number(req.body.rating),
      photo:  req.file ? req.file.path : '',
      location: {
        lat:      parseFloat(lat) || null,
        lng:      parseFloat(lng) || null,
        accuracy: parseFloat(req.body.accuracy) || null,
        address:  req.body.address || ''
      },
      distanceFromBeach: distanceFromBeach ? parseFloat(distanceFromBeach.toFixed(2)) : null,
      isNearBeach
    });

    await report.save();

    req.io.emit('new_report', {
      beachId,
      beachName: beach?.name || 'Unknown Beach',
      username:  req.body.username || 'Anonymous',
      rating:    report.rating,
      waves:     report.waves,
    });

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── 4. GET /:beachId (recent reports) ───────────────────────────────
router.get('/:beachId', async (req, res) => {
  try {
    const reports = await Report.find({ beachId: req.params.beachId })
      .sort({ createdAt: -1 }).limit(10);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;