import jsPDF from 'jspdf';

export const generateDiagnosticPDF = (patientInfo, selectedSymptoms, diagnosticResults, symptomsList) => {
  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // En-tête principal avec logo AFRIQUADIS
    pdf.setFillColor(255, 140, 0); // Orange AFRIQUADIS
    pdf.rect(0, 0, pageWidth, 50, 'F');

    // Logo AFRIQUADIS (texte stylisé)
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(36);
    pdf.setFont('helvetica', 'bold');
    pdf.text('AFRIQUADIS', pageWidth / 2, 30, { align: 'center' });

    // Sous-titre
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Diagnostic IA - Médecine Naturelle Africaine', pageWidth / 2, 40, { align: 'center' });
