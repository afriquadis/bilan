const router = require('express').Router();
const { generateOrdonnancePdf } = require('../utils/pdfGenerator');
const { sendOrdonnanceEmail } = require('../utils/emailSender');
const path = require('path');
const fs = require('fs');

// POST /api/ordonnance/send
// { toEmail: string, patientName: string, prescriptions: string[], date?: string }
router.post('/send', async (req, res) => {
  try {
    const { toEmail, patientName, prescriptions, date } = req.body || {};
    if (!toEmail || !patientName || !Array.isArray(prescriptions)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }
    const pdfPath = await generateOrdonnancePdf({ patientName, prescriptions, date });
    const info = await sendOrdonnanceEmail(toEmail, pdfPath);
    res.json({ ok: true, pdfPath, messageId: info.messageId });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;

// GET/POST /api/ordonnance/download — generate and stream PDF directly
router.post('/download', async (req, res) => {
  try {
    const { patientName, prescriptions, date } = req.body || {};
    if (!patientName || !Array.isArray(prescriptions)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }
    const pdfPath = await generateOrdonnancePdf({ patientName, prescriptions, date });
    res.download(pdfPath, 'ordonnance.pdf');
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET /api/ordonnance/file?file=ordonnance_*.pdf — stream an existing file from output folder
router.get('/file', async (req, res) => {
  try {
    const file = String(req.query.file || '');
    if (!file) return res.status(400).json({ error: 'Missing file parameter' });
    const safeName = path.basename(file);
    const filePath = path.resolve(process.cwd(), 'server', 'output', safeName);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'File not found' });
    return res.download(filePath, safeName);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


