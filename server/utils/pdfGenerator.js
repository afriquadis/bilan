const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

/**
 * Generate Ordonnance PDF
 * @param {{ patientName: string, prescriptions: string[], date?: string }} data
 * @returns {Promise<string>} absolute path to generated pdf
 */
async function generateOrdonnancePdf(data) {
  const outDir = path.resolve(process.cwd(), 'server', 'output');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const filePath = path.join(outDir, `ordonnance_${Date.now()}.pdf`);

  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      // Header
      doc
        .fontSize(20)
        .fillColor('#0ea5e9')
        .text('AFRIQUADIS - Ordonnance Médicale', { align: 'center' })
        .moveDown(1);

      // Patient
      doc
        .fontSize(12)
        .fillColor('#111')
        .text(`Patient: ${data.patientName || 'N/A'}`)
        .text(`Date: ${data.date || new Date().toLocaleDateString()}`)
        .moveDown(1);

      // Prescriptions
      doc.fontSize(14).fillColor('#0f172a').text('Prescriptions:', { underline: true }).moveDown(0.5);
      doc.fontSize(12).fillColor('#111');
      (data.prescriptions || []).forEach((p, i) => {
        doc.text(`${i + 1}. ${p}`);
      });

      // Footer
      doc.moveDown(2);
      doc.fontSize(10).fillColor('#6b7280').text('Docteur AFRIQUADIS', { align: 'right' });
      doc.fontSize(10).fillColor('#6b7280').text('Signature électronique', { align: 'right' });

      doc.end();
      stream.on('finish', () => resolve(filePath));
      stream.on('error', reject);
    } catch (e) {
      reject(e);
    }
  });
}

module.exports = { generateOrdonnancePdf };


