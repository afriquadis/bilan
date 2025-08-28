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

    // Fonction pour ajouter une nouvelle page avec en-tête
    const addNewPageWithHeader = () => {
      pdf.addPage();
      yPosition = margin;
      
      // En-tête sur chaque page
      pdf.setFillColor(255, 140, 0); // Orange AFRIQUADIS
      pdf.rect(0, 0, pageWidth, 35, 'F');
      
      // Logo AFRIQUADIS (texte stylisé)
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.text('AFRIQUADIS', pageWidth / 2, 22, { align: 'center' });
      
      // Sous-titre
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text('Diagnostic IA - Médecine Naturelle Africaine', pageWidth / 2, 30, { align: 'center' });
      
      // Retour au texte noir
      pdf.setTextColor(0, 0, 0);
      yPosition = 50;
    };

    // Première page avec en-tête principal
    // En-tête principal avec gradient orange
    pdf.setFillColor(255, 140, 0); // Orange AFRIQUADIS
    pdf.rect(0, 0, pageWidth, 45, 'F');
    
    // Logo AFRIQUADIS (texte stylisé)
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(32);
    pdf.setFont('helvetica', 'bold');
    pdf.text('AFRIQUADIS', pageWidth / 2, 28, { align: 'center' });
    
    // Sous-titre
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Diagnostic IA - Médecine Naturelle Africaine', pageWidth / 2, 38, { align: 'center' });
    
    // Titre du rapport
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text('RAPPORT DE DIAGNOSTIC MÉDICAL', pageWidth / 2, 65, { align: 'center' });

    yPosition = 85;

    // Informations du patient avec design amélioré
    pdf.setFillColor(240, 248, 255); // Bleu très clair
    pdf.rect(margin - 5, yPosition - 5, pageWidth - 2 * margin + 10, 80, 'F');
    
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(0, 100, 200); // Bleu AFRIQUADIS
    pdf.text('📋 INFORMATIONS DU PATIENT', margin, yPosition);
    yPosition += 15;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(0, 0, 0);
    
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
      pdf.setTextColor(0, 100, 200);
      pdf.text(`${label}:`, margin, yPosition);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      pdf.text(value, margin + 35, yPosition);
      yPosition += 8;
    });

    yPosition += 10;

    // Antécédents médicaux
    if (patientInfo.medicalHistory) {
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('Antécédents médicaux:', margin, yPosition);
      yPosition += 8;
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      pdf.text(patientInfo.medicalHistory, margin, yPosition);
      yPosition += 12;
    }

    // Allergies et médicaments
    if (patientInfo.allergies || patientInfo.currentMedications) {
      if (patientInfo.allergies) {
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 100, 200);
        pdf.text('Allergies:', margin, yPosition);
        yPosition += 8;
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(0, 0, 0);
        pdf.text(patientInfo.allergies, margin, yPosition);
        yPosition += 8;
      }
      
      if (patientInfo.currentMedications) {
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 100, 200);
        pdf.text('Médicaments actuels:', margin, yPosition);
        yPosition += 8;
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(0, 0, 0);
        pdf.text(patientInfo.currentMedications, margin, yPosition);
        yPosition += 12;
      }
    }

    yPosition += 15;

    // Symptômes sélectionnés avec design amélioré
    pdf.setFillColor(255, 248, 220); // Jaune très clair
    pdf.rect(margin - 5, yPosition - 5, pageWidth - 2 * margin + 10, 60, 'F');
    
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(255, 140, 0); // Orange AFRIQUADIS
    pdf.text('🔍 SYMPTÔMES SÉLECTIONNÉS', margin, yPosition);
    yPosition += 15;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(0, 0, 0);
    
    symptomsList.forEach((symptom, index) => {
      if (yPosition > pageHeight - 150) {
        addNewPageWithHeader();
      }
      pdf.text(`• ${symptom}`, margin + 5, yPosition);
      yPosition += 8;
    });

    yPosition += 20;

    // Résultats du diagnostic avec design amélioré
    pdf.setFontSize(18);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(0, 100, 200);
    pdf.text('🏥 RÉSULTATS DU DIAGNOSTIC IA', margin, yPosition);
    yPosition += 20;

    diagnosticResults.forEach((result, index) => {
      if (yPosition > pageHeight - 250) {
        addNewPageWithHeader();
      }

      // Encadré pour chaque pathologie
      pdf.setFillColor(248, 250, 252); // Gris très clair
      pdf.rect(margin - 5, yPosition - 5, pageWidth - 2 * margin + 10, 120, 'F');
      pdf.setDrawColor(0, 100, 200);
      pdf.setLineWidth(0.5);
      pdf.rect(margin - 5, yPosition - 5, pageWidth - 2 * margin + 10, 120, 'S');

      // En-tête de la pathologie
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`${index + 1}. ${result.name}`, margin, yPosition);
      yPosition += 12;

      // Informations de base
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      
      // Badges d'information avec couleurs
      pdf.setFillColor(255, 140, 0); // Orange
      pdf.rect(margin, yPosition - 2, 60, 8, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(9);
      pdf.text(`Confiance: ${result.confidence}%`, margin + 2, yPosition + 2);
      
      pdf.setFillColor(0, 100, 200); // Bleu
      pdf.rect(margin + 65, yPosition - 2, 50, 8, 'F');
      pdf.text(`Sévérité: ${result.severity}`, margin + 67, yPosition + 2);
      
      pdf.setFillColor(34, 197, 94); // Vert
      pdf.rect(margin + 120, yPosition - 2, 60, 8, 'F');
      pdf.text(`Catégorie: ${result.category}`, margin + 122, yPosition + 2);
      
      yPosition += 15;
      pdf.setTextColor(0, 0, 0);

      // Description
      pdf.text(`Description: ${result.description}`, margin, yPosition);
      yPosition += 12;

      // Kit AFRIQUADIS avec design spécial
      pdf.setFillColor(255, 248, 220); // Jaune clair
      pdf.rect(margin, yPosition - 2, pageWidth - 2 * margin, 40, 'F');
      pdf.setDrawColor(255, 140, 0);
      pdf.rect(margin, yPosition - 2, pageWidth - 2 * margin, 40, 'S');
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(255, 140, 0);
      pdf.text(`💊 Kit AFRIQUADIS: ${result.afriquadisKit.name}`, margin + 5, yPosition + 5);
      yPosition += 8;

      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Prix: ${result.afriquadisKit.price}`, margin + 5, yPosition + 5);
      yPosition += 8;

      pdf.text(`Produits inclus:`, margin + 5, yPosition + 5);
      yPosition += 8;

      result.afriquadisKit.products.forEach(product => {
        pdf.text(`  • ${product}`, margin + 10, yPosition + 5);
        yPosition += 6;
      });

      yPosition += 15;

      // Recommandations
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('Recommandations:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      result.recommendations.slice(0, 3).forEach(rec => {
        pdf.text(`  • ${rec}`, margin + 5, yPosition);
        yPosition += 6;
      });

      yPosition += 15;
    });

    // Pied de page avec design amélioré
    pdf.setFillColor(240, 248, 255); // Bleu très clair
    pdf.rect(0, pageHeight - 30, pageWidth, 30, 'F');
    
    const currentDate = new Date().toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    
    pdf.setFontSize(10);
    pdf.setTextColor(0, 100, 200);
    pdf.text(`Généré le ${currentDate} par AFRIQUADIS Diagnostic IA`, pageWidth / 2, pageHeight - 20, { align: 'center' });
    
    // Informations de contact
    pdf.text('Contact: contact@afriquadis.com | Tél: +225 XX XX XX XX', pageWidth / 2, pageHeight - 15, { align: 'center' });
    
    // Logo AFRIQUADIS en bas
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(255, 140, 0);
    pdf.text('AFRIQUADIS', pageWidth / 2, pageHeight - 8, { align: 'center' });

    // Télécharger le PDF
    const fileName = `diagnostic-afriquadis-${patientInfo.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
    
    return true;
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    return false;
  }
};
