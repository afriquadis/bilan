import jsPDF from 'jspdf';

interface PatientInfo {
  name: string;
  age: string;
  gender: string;
  phone: string;
  weight: string;
  height: string;
  medicalHistory: string;
  allergies: string;
  currentMedications: string;
}

interface Pathology {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  confidence: number;
  severity: string;
  category: string;
  recommendations: string[];
  afriquadisKit: {
    id: string;
    name: string;
    description: string;
    products: string[];
    price: string;
  };
  prevention: string[];
  emergency: boolean;
}

export const generateDiagnosticPDF = (
  patientInfo: PatientInfo,
  selectedSymptoms: string[],
  diagnosticResults: Pathology[],
  symptomsList: string[]
) => {
  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // En-tête avec logo AFRIQUADIS
    pdf.setFillColor(255, 140, 0); // Orange AFRIQUADIS
    pdf.rect(0, 0, pageWidth, 45, 'F');
    
    // Titre principal
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(28);
    pdf.setFont('helvetica', 'bold');
    pdf.text('AFRIQUADIS', pageWidth / 2, 28, { align: 'center' });
    
    // Sous-titre
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Diagnostic IA - Médecine Naturelle Africaine', pageWidth / 2, 38, { align: 'center' });
    
    // Retour au texte noir
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(18);
    pdf.setFont('helvetica', 'bold');
    pdf.text('RAPPORT DE DIAGNOSTIC MÉDICAL', pageWidth / 2, 65, { align: 'center' });

    yPosition = 85;

    // Informations du patient
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('📋 INFORMATIONS DU PATIENT', margin, yPosition);
    yPosition += 12;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    
    const patientData = [
      { label: 'Nom', value: patientInfo.name },
      { label: 'Âge', value: `${patientInfo.age} ans` },
      { label: 'Genre', value: patientInfo.gender === 'male' ? 'Homme' : 'Femme' },
      { label: 'Téléphone', value: patientInfo.phone || 'Non renseigné' },
      { label: 'Poids', value: patientInfo.weight ? `${patientInfo.weight} kg` : 'Non renseigné' },
      { label: 'Taille', value: patientInfo.height ? `${patientInfo.height} cm` : 'Non renseigné' }
    ];

    patientData.forEach(({ label, value }) => {
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${label}:`, margin, yPosition);
      pdf.setFont('helvetica', 'normal');
      pdf.text(value, margin + 25, yPosition);
      yPosition += 8;
    });

    yPosition += 8;

    // Antécédents médicaux
    if (patientInfo.medicalHistory) {
      pdf.setFont('helvetica', 'bold');
      pdf.text('Antécédents médicaux:', margin, yPosition);
      yPosition += 8;
      pdf.setFont('helvetica', 'normal');
      pdf.text(patientInfo.medicalHistory, margin, yPosition);
      yPosition += 12;
    }

    // Allergies et médicaments
    if (patientInfo.allergies || patientInfo.currentMedications) {
      if (patientInfo.allergies) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Allergies:', margin, yPosition);
        yPosition += 8;
        pdf.setFont('helvetica', 'normal');
        pdf.text(patientInfo.allergies, margin, yPosition);
        yPosition += 8;
      }
      
      if (patientInfo.currentMedications) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Médicaments actuels:', margin, yPosition);
        yPosition += 8;
        pdf.setFont('helvetica', 'normal');
        pdf.text(patientInfo.currentMedications, margin, yPosition);
        yPosition += 12;
      }
    }

    // Symptômes sélectionnés
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('🔍 SYMPTÔMES SÉLECTIONNÉS', margin, yPosition);
    yPosition += 12;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    
    symptomsList.forEach((symptom, index) => {
      if (yPosition > pageHeight - 120) {
        pdf.addPage();
        yPosition = margin;
      }
      pdf.text(`• ${symptom}`, margin + 5, yPosition);
      yPosition += 8;
    });

    yPosition += 15;

    // Résultats du diagnostic
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('🏥 RÉSULTATS DU DIAGNOSTIC IA', margin, yPosition);
    yPosition += 15;

    diagnosticResults.forEach((result, index) => {
      if (yPosition > pageHeight - 200) {
        pdf.addPage();
        yPosition = margin;
      }

      // En-tête de la pathologie
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${index + 1}. ${result.name}`, margin, yPosition);
      yPosition += 8;

      // Informations de base
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      
      // Badges d'information
      const infoText = `Confiance: ${result.confidence}% | Sévérité: ${result.severity} | Catégorie: ${result.category}`;
      pdf.text(infoText, margin, yPosition);
      yPosition += 8;

      // Description
      pdf.text(`Description: ${result.description}`, margin, yPosition);
      yPosition += 8;

      // Kit AFRIQUADIS
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`💊 Kit AFRIQUADIS: ${result.afriquadisKit.name}`, margin, yPosition);
      yPosition += 8;

      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Prix: ${result.afriquadisKit.price}`, margin, yPosition);
      yPosition += 8;

      pdf.text(`Produits inclus:`, margin, yPosition);
      yPosition += 8;

      result.afriquadisKit.products.forEach(product => {
        pdf.text(`  • ${product}`, margin + 5, yPosition);
        yPosition += 6;
      });

      yPosition += 8;

      // Recommandations
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Recommandations:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFont('helvetica', 'normal');
      result.recommendations.slice(0, 3).forEach(rec => {
        pdf.text(`  • ${rec}`, margin + 5, yPosition);
        yPosition += 6;
      });

      yPosition += 10;
    });

    // Pied de page
    const currentDate = new Date().toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    
    pdf.setFontSize(10);
    pdf.setTextColor(128, 128, 128);
    pdf.text(`Généré le ${currentDate} par AFRIQUADIS Diagnostic IA`, pageWidth / 2, pageHeight - 15, { align: 'center' });
    
    // Informations de contact
    pdf.text('Contact: contact@afriquadis.com | Tél: +225 XX XX XX XX', pageWidth / 2, pageHeight - 10, { align: 'center' });

    // Télécharger le PDF
    const fileName = `diagnostic-afriquadis-${patientInfo.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
    
    return true;
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    return false;
  }
};
