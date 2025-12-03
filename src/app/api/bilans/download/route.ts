import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await request.json();
    const { patientInfo, selectedSymptoms, results, timestamp } = body;

    // Générer le contenu HTML du PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Bilan Diagnostic AFRIQUADIS</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #f97316; padding-bottom: 20px; }
          .logo { font-size: 24px; font-weight: bold; color: #f97316; }
          .section { margin: 20px 0; }
          .section-title { font-size: 18px; font-weight: bold; color: #1e40af; margin-bottom: 10px; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 10px 0; }
          .info-item { padding: 5px 0; }
          .symptom-tag { display: inline-block; background: #fed7aa; color: #c2410c; padding: 2px 8px; margin: 2px; border-radius: 12px; font-size: 12px; }
          .pathology { border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 8px; }
          .pathology-title { font-weight: bold; color: #374151; margin-bottom: 5px; }
          .confidence { color: #059669; font-weight: bold; }
          .recommendation { margin: 5px 0; padding-left: 15px; }
          .footer { margin-top: 40px; text-align: center; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">AFRIQUADIS</div>
          <h1>Bilan de Diagnostic IA</h1>
          <p>Généré le ${new Date(timestamp).toLocaleDateString('fr-FR')}</p>
        </div>

        <div class="section">
          <div class="section-title">Informations du Patient</div>
          <div class="info-grid">
            <div class="info-item"><strong>Nom:</strong> ${patientInfo.name}</div>
            <div class="info-item"><strong>Âge:</strong> ${patientInfo.age} ans</div>
            <div class="info-item"><strong>Genre:</strong> ${patientInfo.gender === 'male' ? 'Homme' : 'Femme'}</div>
            <div class="info-item"><strong>Téléphone:</strong> ${patientInfo.phone || 'Non renseigné'}</div>
            <div class="info-item"><strong>Poids:</strong> ${patientInfo.weight || 'Non renseigné'} kg</div>
            <div class="info-item"><strong>Taille:</strong> ${patientInfo.height || 'Non renseigné'} cm</div>
          </div>
          ${patientInfo.medicalHistory ? `<div class="info-item"><strong>Antécédents:</strong> ${patientInfo.medicalHistory}</div>` : ''}
          ${patientInfo.allergies ? `<div class="info-item"><strong>Allergies:</strong> ${patientInfo.allergies}</div>` : ''}
          ${patientInfo.currentMedications ? `<div class="info-item"><strong>Médicaments actuels:</strong> ${patientInfo.currentMedications}</div>` : ''}
        </div>

        <div class="section">
          <div class="section-title">Symptômes Analysés</div>
          <div>
            ${selectedSymptoms.map((symptom: string) => `<span class="symptom-tag">${symptom}</span>`).join(' ')}
          </div>
        </div>

        <div class="section">
          <div class="section-title">Résultats du Diagnostic</div>
          ${results.map((result: any) => `
            <div class="pathology">
              <div class="pathology-title">${result.name}</div>
              <p><strong>Confiance:</strong> <span class="confidence">${result.confidence}%</span></p>
              <p><strong>Catégorie:</strong> ${result.category}</p>
              <p><strong>Sévérité:</strong> ${result.severity}</p>
              <p><strong>Description:</strong> ${result.description}</p>
              
              <div class="section">
                <strong>Recommandations:</strong>
                ${result.recommendations.map((rec: string) => `<div class="recommendation">• ${rec}</div>`).join('')}
              </div>
              
              <div class="section">
                <strong>Kit AFRIQUADIS Recommandé:</strong>
                <p><strong>${result.afriquadisKit.name}</strong></p>
                <p>${result.afriquadisKit.description}</p>
                <p><strong>Prix:</strong> ${result.afriquadisKit.price}</p>
                <p><strong>Produits inclus:</strong></p>
                ${result.afriquadisKit.products.map((product: string) => `<div class="recommendation">• ${product}</div>`).join('')}
              </div>
              
              ${result.emergency ? '<p style="color: #dc2626; font-weight: bold;">⚠️ URGENCE MÉDICALE - Consultation immédiate requise</p>' : ''}
            </div>
          `).join('')}
        </div>

        <div class="footer">
          <p>Ce bilan a été généré automatiquement par l'intelligence artificielle AFRIQUADIS</p>
          <p>Pour toute question, contactez votre médecin traitant</p>
        </div>
      </body>
      </html>
    `;

    // Pour l'instant, retournons le HTML (en production, utilisez une librairie comme puppeteer ou jsPDF)
    // Vous pouvez implémenter la génération PDF ici
    
    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': `attachment; filename="bilan-${patientInfo.name}-${new Date(timestamp).toLocaleDateString()}.html"`
      }
    });
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
