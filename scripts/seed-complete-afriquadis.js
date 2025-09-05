const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding de la base de données AFRIQUADIS...');

  try {
    // Nettoyer la base de données
    console.log('🧹 Nettoyage de la base de données...');
    
    try {
      await prisma.uploadedFile.deleteMany();
    } catch (error) {
      console.log('⚠️ Table UploadedFile non trouvée, ignorée');
    }
    
    try {
      await prisma.socialPost.deleteMany();
    } catch (error) {
      console.log('⚠️ Table SocialPost non trouvée, ignorée');
    }
    
    try {
      await prisma.diagnostic.deleteMany();
    } catch (error) {
      console.log('⚠️ Table Diagnostic non trouvée, ignorée');
    }
    
    try {
      await prisma.user.deleteMany();
    } catch (error) {
      console.log('⚠️ Table User non trouvée, ignorée');
    }
    
    try {
      await prisma.symptom.deleteMany();
    } catch (error) {
      console.log('⚠️ Table Symptom non trouvée, ignorée');
    }
    
    try {
      await prisma.product.deleteMany();
    } catch (error) {
      console.log('⚠️ Table Product non trouvée, ignorée');
    }
    
    try {
      await prisma.pathology.deleteMany();
    } catch (error) {
      console.log('⚠️ Table Pathology non trouvée, ignorée');
    }

    // Créer les utilisateurs
    console.log('👥 Création des utilisateurs...');
    
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const users = await Promise.all([
      prisma.user.create({
        data: {
          email: 'admin@gmail.com',
          passwordHash: hashedPassword,
          name: 'Administrateur AFRIQUADIS',
          role: 'ADMIN',
          phone: '+2250700000000'
        }
      }),
      prisma.user.create({
        data: {
          email: 'medecin@afriquadis.com',
          passwordHash: hashedPassword,
          name: 'Dr. Koné Mariam',
          role: 'DOCTOR',
          phone: '+2250700000001'
        }
      }),
      prisma.user.create({
        data: {
          email: 'conseiller@afriquadis.com',
          passwordHash: hashedPassword,
          name: 'Conseiller Santé',
          role: 'COUNSELOR',
          phone: '+2250700000002'
        }
      }),
      prisma.user.create({
        data: {
          email: 'patient@afriquadis.com',
          passwordHash: hashedPassword,
          name: 'Patient Test',
          role: 'PATIENT',
          phone: '+2250700000003'
        }
      })
    ]);

    console.log(`✅ ${users.length} utilisateurs créés`);

    // Créer les symptômes
    console.log('🩺 Création des symptômes...');
    
    const symptoms = await Promise.all([
      // Symptômes généraux
      prisma.symptom.create({ 
        data: { 
          name: 'Fatigue', 
          category: 'GENERAL',
          severity: 'MODERATE',
          description: 'Sensation de lassitude et manque d\'énergie',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Fièvre', 
          category: 'GENERAL',
          severity: 'MODERATE',
          description: 'Élévation de la température corporelle',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Perte de poids', 
          category: 'GENERAL',
          severity: 'HIGH',
          description: 'Diminution du poids corporel',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur', 
          category: 'GENERAL',
          severity: 'MODERATE',
          description: 'Sensation désagréable ou pénible',
          pathologies: []
        } 
      }),
      
      // Symptômes cardiovasculaires
      prisma.symptom.create({ 
        data: { 
          name: 'Palpitations', 
          category: 'CARDIOVASCULAR',
          severity: 'MODERATE',
          description: 'Sensation de battements cardiaques rapides ou irréguliers',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur à la poitrine', 
          category: 'CARDIOVASCULAR',
          severity: 'HIGH',
          description: 'Douleur dans la région thoracique',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Essoufflement', 
          category: 'CARDIOVASCULAR',
          severity: 'MODERATE',
          description: 'Difficulté à respirer normalement',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Gonflement des pieds', 
          category: 'CARDIOVASCULAR',
          severity: 'MODERATE',
          description: 'Œdème des membres inférieurs',
          pathologies: []
        } 
      }),
      
      // Symptômes neurologiques
      prisma.symptom.create({ 
        data: { 
          name: 'Maux de tête', 
          category: 'NEUROLOGICAL',
          severity: 'LOW',
          description: 'Douleur dans la région crânienne',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Vertiges', 
          category: 'NEUROLOGICAL',
          severity: 'MODERATE',
          description: 'Sensation de rotation ou d\'instabilité',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Crises convulsives', 
          category: 'NEUROLOGICAL',
          severity: 'HIGH',
          description: 'Mouvements involontaires et contractions musculaires',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Perte de conscience', 
          category: 'NEUROLOGICAL',
          severity: 'HIGH',
          description: 'Perte temporaire de la conscience',
          pathologies: []
        } 
      }),
      
      // Symptômes digestifs
      prisma.symptom.create({ 
        data: { 
          name: 'Nausées', 
          category: 'DIGESTIVE',
          severity: 'LOW',
          description: 'Sensation de malaise gastrique',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Vomissements', 
          category: 'DIGESTIVE',
          severity: 'MODERATE',
          description: 'Rejet du contenu gastrique',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur à l\'estomac', 
          category: 'DIGESTIVE',
          severity: 'MODERATE',
          description: 'Douleur dans la région gastrique',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Ballonnements', 
          category: 'DIGESTIVE',
          severity: 'LOW',
          description: 'Sensation de gonflement abdominal',
          pathologies: []
        } 
      }),
      
      // Symptômes respiratoires
      prisma.symptom.create({ 
        data: { 
          name: 'Toux', 
          category: 'RESPIRATORY',
          severity: 'LOW',
          description: 'Expiration brusque et bruyante',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Sifflements respiratoires', 
          category: 'RESPIRATORY',
          severity: 'MODERATE',
          description: 'Bruits respiratoires anormaux',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Nez bouché', 
          category: 'RESPIRATORY',
          severity: 'LOW',
          description: 'Obstruction nasale',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Oppression thoracique', 
          category: 'RESPIRATORY',
          severity: 'MODERATE',
          description: 'Sensation de compression thoracique',
          pathologies: []
        } 
      }),
      
      // Symptômes urinaires
      prisma.symptom.create({ 
        data: { 
          name: 'Difficulté à uriner', 
          category: 'URINARY',
          severity: 'MODERATE',
          description: 'Problème lors de la miction',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Besoin fréquent d\'uriner', 
          category: 'URINARY',
          severity: 'MODERATE',
          description: 'Envies fréquentes d\'uriner',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Jet d\'urine faible', 
          category: 'URINARY',
          severity: 'MODERATE',
          description: 'Faible débit urinaire',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Brûlure à la miction', 
          category: 'URINARY',
          severity: 'MODERATE',
          description: 'Sensation de brûlure lors de la miction',
          pathologies: []
        } 
      }),
      
      // Symptômes visuels
      prisma.symptom.create({ 
        data: { 
          name: 'Vision floue', 
          category: 'VISUAL',
          severity: 'MODERATE',
          description: 'Vision imprécise ou trouble',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Picotements oculaires', 
          category: 'VISUAL',
          severity: 'LOW',
          description: 'Sensation de picotement dans les yeux',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Sensibilité à la lumière', 
          category: 'VISUAL',
          severity: 'LOW',
          description: 'Intolérance à la lumière',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Rougeur oculaire', 
          category: 'VISUAL',
          severity: 'LOW',
          description: 'Rougeur des yeux',
          pathologies: []
        } 
      }),
      
      // Symptômes cutanés
      prisma.symptom.create({ 
        data: { 
          name: 'Pâleur', 
          category: 'SKIN',
          severity: 'MODERATE',
          description: 'Teint pâle anormal',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Jaunisse', 
          category: 'SKIN',
          severity: 'HIGH',
          description: 'Coloration jaune de la peau et des yeux',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Plaies qui cicatrisent mal', 
          category: 'SKIN',
          severity: 'MODERATE',
          description: 'Cicatrisation lente des plaies',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Saignements de nez', 
          category: 'SKIN',
          severity: 'LOW',
          description: 'Écoulement de sang par le nez',
          pathologies: []
        } 
      }),
      
      // Symptômes articulaires
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur articulaire', 
          category: 'JOINT',
          severity: 'MODERATE',
          description: 'Douleur dans les articulations',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Raideur', 
          category: 'JOINT',
          severity: 'MODERATE',
          description: 'Rigidité des articulations',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Gonflement des articulations', 
          category: 'JOINT',
          severity: 'MODERATE',
          description: 'Œdème articulaire',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Rougeur articulaire', 
          category: 'JOINT',
          severity: 'MODERATE',
          description: 'Rougeur des articulations',
          pathologies: []
        } 
      }),
      
      // Symptômes spécifiques
      prisma.symptom.create({ 
        data: { 
          name: 'Soif excessive', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Besoin excessif de boire',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Urines fréquentes', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Mictions fréquentes',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Amaigrissement inexpliqué', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Perte de poids sans cause apparente',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Ongles cassants', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Ongles fragiles qui se cassent facilement',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Boule ou masse anormale', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Grosseur anormale dans le corps',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Saignements inhabituels', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Saignements anormaux',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Faiblesse musculaire', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Diminution de la force musculaire',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Perte d\'appétit', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Diminution de l\'envie de manger',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Tremblements involontaires', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Mouvements tremblants involontaires',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Regard fixe', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Regard immobile et fixe',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Urines foncées', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Urines de couleur foncée',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur côté droit abdomen', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleur dans la partie droite de l\'abdomen',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Brûlure gastrique', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Sensation de brûlure dans l\'estomac',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Cycles menstruels irréguliers', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Règles irrégulières',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleurs pelviennes', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleurs dans la région pelvienne',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Règles abondantes', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Menstruations très abondantes',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Difficulté à atteindre l\'orgasme', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Problème pour atteindre l\'orgasme',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur pendant les rapports', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleur lors des relations sexuelles',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Baisse de désir sexuel', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Diminution de la libido',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Diminution de la mobilité', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Réduction de la capacité de mouvement',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Dysfonction érectile', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Problème d\'érection',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Éjaculation précoce', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Éjaculation trop rapide',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Baisse de libido', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Diminution du désir sexuel',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur au visage', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleur dans la région faciale',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Écoulement nasal', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Écoulement par le nez',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Maux de tête frontaux', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Douleur dans la région frontale',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Gonflement au cou', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Œdème dans la région cervicale',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Difficulté à avaler', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Problème pour déglutir',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Sensation d\'étouffement', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Sensation de suffocation',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Changements de voix', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Modification de la voix',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur au gros orteil', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleur dans le gros orteil',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Chaleur de l\'articulation', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Sensation de chaleur dans l\'articulation',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Forte fièvre', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Fièvre élevée',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Frissons', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Sensation de froid avec tremblements',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Sueurs abondantes', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Transpiration excessive',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Fatigue extrême', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Fatigue très importante',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur musculaire', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleur dans les muscles',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Confusion', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Trouble de la conscience',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Manque d\'énergie', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Absence d\'énergie',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Difficulté de concentration', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Problème pour se concentrer',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Infections fréquentes', 
          category: 'SPECIFIC',
          severity: 'HIGH',
          description: 'Infections qui se répètent',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Cicatrisation lente', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Cicatrisation qui prend du temps',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Gonflement du bas-ventre', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Œdème de la partie basse de l\'abdomen',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Grosseur à l\'aine', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Masse dans la région inguinale',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Grosseur aux testicules', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Masse dans la région testiculaire',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Gêne en position debout', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Inconfort en position debout',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleurs musculaires', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Douleurs dans les muscles',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Diarrhée', 
          category: 'SPECIFIC',
          severity: 'MODERATE',
          description: 'Selles liquides fréquentes',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Douleur au talon', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Douleur dans la région du talon',
          pathologies: []
        } 
      }),
      prisma.symptom.create({ 
        data: { 
          name: 'Sensation de piqûre sous le pied', 
          category: 'SPECIFIC',
          severity: 'LOW',
          description: 'Sensation de piqûre sous la plante du pied',
          pathologies: []
        } 
      })
    ]);

    console.log(`✅ ${symptoms.length} symptômes créés`);

    // Créer les pathologies avec leurs symptômes associés
    console.log('🏥 Création des pathologies...');
    
    const pathologies = [
      {
        name: 'Hypertension artérielle',
        description: 'Pression artérielle élevée nécessitant un suivi médical',
        severity: 'MODERATE',
        category: 'CARDIOVASCULAR',
        symptoms: ['Maux de tête', 'Vertiges', 'Fatigue', 'Vision floue', 'Palpitations', 'Saignements de nez'],
        advice: {
          recommendations: ['Contrôle tensionnel régulier', 'Régime pauvre en sel', 'Activité physique modérée'],
          precautions: ['Éviter le stress', 'Limiter l\'alcool', 'Surveiller le poids']
        }
      },
      {
        name: 'Diabète',
        description: 'Trouble du métabolisme du glucose',
        severity: 'HIGH',
        category: 'ENDOCRINE',
        symptoms: ['Soif excessive', 'Urines fréquentes', 'Fatigue', 'Amaigrissement inexpliqué', 'Vision floue', 'Plaies qui cicatrisent mal'],
        advice: {
          recommendations: ['Contrôle glycémique régulier', 'Régime équilibré', 'Activité physique'],
          precautions: ['Éviter les sucres rapides', 'Surveiller les pieds', 'Consultation endocrinologue']
        }
      },
      {
        name: 'Anémie',
        description: 'Diminution du taux d\'hémoglobine dans le sang',
        severity: 'MODERATE',
        category: 'HEMATOLOGICAL',
        symptoms: ['Fatigue', 'Pâleur', 'Essoufflement', 'Vertiges', 'Palpitations', 'Ongles cassants'],
        advice: {
          recommendations: ['Régime riche en fer', 'Supplémentation en fer', 'Repos'],
          precautions: ['Éviter les efforts intenses', 'Surveiller l\'alimentation', 'Consultation hématologue']
        }
      },
      {
        name: 'Prostate (HBP)',
        description: 'Hypertrophie bénigne de la prostate',
        severity: 'MODERATE',
        category: 'UROLOGICAL',
        symptoms: ['Difficulté à uriner', 'Besoin fréquent d\'uriner', 'Jet d\'urine faible', 'Brûlure à la miction'],
        advice: {
          recommendations: ['Hydratation suffisante', 'Éviter l\'alcool le soir', 'Activité physique'],
          precautions: ['Surveillance régulière', 'Consultation urologue', 'Éviter la rétention']
        }
      },
      {
        name: 'Asthme',
        description: 'Maladie inflammatoire des bronches',
        severity: 'HIGH',
        category: 'RESPIRATORY',
        symptoms: ['Essoufflement', 'Sifflements respiratoires', 'Toux', 'Oppression thoracique'],
        advice: {
          recommendations: ['Éviter les allergènes', 'Traitement de fond', 'Activité physique adaptée'],
          precautions: ['Avoir un traitement de crise', 'Éviter le tabac', 'Surveillance régulière']
        }
      },
      {
        name: 'Tumeur / Cancer',
        description: 'Formation anormale de cellules',
        severity: 'CRITICAL',
        category: 'ONCOLOGICAL',
        symptoms: ['Fatigue', 'Perte de poids', 'Douleur', 'Boule ou masse anormale', 'Saignements inhabituels'],
        advice: {
          recommendations: ['Consultation oncologue urgente', 'Examens complémentaires', 'Support psychologique'],
          precautions: ['Ne pas tarder', 'Suivre les traitements', 'Maintenir l\'espoir']
        }
      },
      {
        name: 'Perte de poids (rapide et involontaire)',
        description: 'Amaigrissement non désiré',
        severity: 'HIGH',
        category: 'GENERAL',
        symptoms: ['Amaigrissement visible', 'Fatigue', 'Faiblesse musculaire', 'Perte d\'appétit'],
        advice: {
          recommendations: ['Consultation médicale urgente', 'Examens complémentaires', 'Régime hypercalorique'],
          precautions: ['Ne pas négliger', 'Identifier la cause', 'Surveillance rapprochée']
        }
      },
      {
        name: 'Épilepsie',
        description: 'Trouble neurologique caractérisé par des crises',
        severity: 'HIGH',
        category: 'NEUROLOGICAL',
        symptoms: ['Crises convulsives', 'Perte de conscience', 'Tremblements involontaires', 'Regard fixe'],
        advice: {
          recommendations: ['Traitement antiépileptique', 'Éviter les facteurs déclenchants', 'Surveillance'],
          precautions: ['Ne jamais arrêter le traitement', 'Éviter l\'alcool', 'Protection lors des crises']
        }
      },
      {
        name: 'Hépatite',
        description: 'Inflammation du foie',
        severity: 'HIGH',
        category: 'HEPATOLOGICAL',
        symptoms: ['Fatigue', 'Jaunisse', 'Urines foncées', 'Douleur côté droit abdomen', 'Nausées', 'Vomissements'],
        advice: {
          recommendations: ['Repos strict', 'Régime pauvre en graisses', 'Hydratation'],
          precautions: ['Éviter l\'alcool', 'Surveillance hépatique', 'Consultation spécialisée']
        }
      },
      {
        name: 'Ulcère',
        description: 'Lésion de la muqueuse gastrique',
        severity: 'MODERATE',
        category: 'DIGESTIVE',
        symptoms: ['Douleur à l\'estomac', 'Brûlure gastrique', 'Nausées', 'Perte d\'appétit', 'Ballonnements'],
        advice: {
          recommendations: ['Régime anti-ulcéreux', 'Éviter les irritants', 'Traitement anti-acide'],
          precautions: ['Éviter l\'aspirine', 'Repas réguliers', 'Gestion du stress']
        }
      },
      {
        name: 'Infertilité féminine',
        description: 'Difficulté à concevoir un enfant',
        severity: 'MODERATE',
        category: 'GYNECOLOGICAL',
        symptoms: ['Difficulté à concevoir', 'Cycles menstruels irréguliers', 'Douleurs pelviennes', 'Règles abondantes'],
        advice: {
          recommendations: ['Consultation gynécologue', 'Examens hormonaux', 'Suivi du cycle'],
          precautions: ['Patience', 'Support psychologique', 'Éviter le stress']
        }
      },
      {
        name: 'Problèmes de vision (yeux)',
        description: 'Troubles de la vue',
        severity: 'MODERATE',
        category: 'OPHTHALMOLOGICAL',
        symptoms: ['Vision floue', 'Picotements oculaires', 'Sensibilité à la lumière', 'Rougeur oculaire'],
        advice: {
          recommendations: ['Consultation ophtalmologue', 'Protection des yeux', 'Repos visuel'],
          precautions: ['Éviter l\'écran prolongé', 'Protection UV', 'Hygiène oculaire']
        }
      },
      {
        name: 'Troubles de l\'orgasme féminin',
        description: 'Difficulté à atteindre l\'orgasme',
        severity: 'LOW',
        category: 'SEXUAL',
        symptoms: ['Difficulté à atteindre l\'orgasme', 'Douleur pendant les rapports', 'Baisse de désir sexuel'],
        advice: {
          recommendations: ['Consultation sexologue', 'Communication avec le partenaire', 'Relaxation'],
          precautions: ['Ne pas se culpabiliser', 'Patience', 'Support psychologique']
        }
      },
      {
        name: 'Arthrose',
        description: 'Usure du cartilage articulaire',
        severity: 'MODERATE',
        category: 'RHEUMATOLOGICAL',
        symptoms: ['Douleur articulaire', 'Raideur', 'Gonflement des articulations', 'Diminution de la mobilité'],
        advice: {
          recommendations: ['Activité physique adaptée', 'Poids idéal', 'Anti-inflammatoires'],
          precautions: ['Éviter les efforts intenses', 'Protection articulaire', 'Consultation rhumatologue']
        }
      },
      {
        name: 'Problème cardiaque',
        description: 'Trouble du système cardiovasculaire',
        severity: 'CRITICAL',
        category: 'CARDIOVASCULAR',
        symptoms: ['Douleur à la poitrine', 'Essoufflement', 'Fatigue', 'Palpitations', 'Gonflement des pieds'],
        advice: {
          recommendations: ['Consultation cardiologue urgente', 'Électrocardiogramme', 'Surveillance tensionnelle'],
          precautions: ['Ne pas tarder', 'Éviter les efforts', 'Appel SAMU si douleur']
        }
      },
      {
        name: 'Problèmes sexuels masculins',
        description: 'Troubles de la fonction sexuelle masculine',
        severity: 'LOW',
        category: 'SEXUAL',
        symptoms: ['Dysfonction érectile', 'Éjaculation précoce', 'Baisse de libido'],
        advice: {
          recommendations: ['Consultation urologue', 'Communication avec le partenaire', 'Gestion du stress'],
          precautions: ['Ne pas se culpabiliser', 'Patience', 'Support psychologique']
        }
      },
      {
        name: 'Sinusite',
        description: 'Inflammation des sinus',
        severity: 'LOW',
        category: 'ENT',
        symptoms: ['Nez bouché', 'Douleur au visage', 'Écoulement nasal', 'Maux de tête frontaux'],
        advice: {
          recommendations: ['Lavages de nez', 'Anti-inflammatoires', 'Hydratation'],
          precautions: ['Éviter les allergènes', 'Surveillance', 'Consultation si persistance']
        }
      },
      {
        name: 'Diminution des globules rouges (Hématies)',
        description: 'Anémie par manque de globules rouges',
        severity: 'MODERATE',
        category: 'HEMATOLOGICAL',
        symptoms: ['Fatigue', 'Essoufflement', 'Pâleur', 'Palpitations'],
        advice: {
          recommendations: ['Régime riche en fer', 'Supplémentation', 'Consultation hématologue'],
          precautions: ['Surveillance alimentaire', 'Éviter les efforts', 'Examens réguliers']
        }
      },
      {
        name: 'Goitre',
        description: 'Augmentation de volume de la thyroïde',
        severity: 'MODERATE',
        category: 'ENDOCRINE',
        symptoms: ['Gonflement au cou', 'Difficulté à avaler', 'Sensation d\'étouffement', 'Changements de voix'],
        advice: {
          recommendations: ['Consultation endocrinologue', 'Examens thyroïdiens', 'Surveillance'],
          precautions: ['Éviter l\'iode excessif', 'Surveillance régulière', 'Consultation si aggravation']
        }
      },
      {
        name: 'Goutte',
        description: 'Arthrite inflammatoire due à l\'acide urique',
        severity: 'MODERATE',
        category: 'RHEUMATOLOGICAL',
        symptoms: ['Douleur au gros orteil', 'Rougeur articulaire', 'Chaleur de l\'articulation', 'Gonflement'],
        advice: {
          recommendations: ['Régime pauvre en purines', 'Anti-inflammatoires', 'Hydratation'],
          precautions: ['Éviter l\'alcool', 'Surveillance alimentaire', 'Consultation rhumatologue']
        }
      },
      {
        name: 'Paludisme sévère',
        description: 'Forme grave du paludisme',
        severity: 'CRITICAL',
        category: 'INFECTIOUS',
        symptoms: ['Forte fièvre', 'Frissons', 'Sueurs abondantes', 'Fatigue extrême', 'Douleur musculaire', 'Confusion'],
        advice: {
          recommendations: ['Hospitalisation urgente', 'Traitement antipaludéen', 'Surveillance intensive'],
          precautions: ['Protection contre les moustiques', 'Traitement préventif', 'Consultation immédiate']
        }
      },
      {
        name: 'Fatigue chronique',
        description: 'Fatigue persistante malgré le repos',
        severity: 'MODERATE',
        category: 'GENERAL',
        symptoms: ['Fatigue', 'Manque d\'énergie', 'Difficulté de concentration'],
        advice: {
          recommendations: ['Repos adapté', 'Activité physique progressive', 'Gestion du stress'],
          precautions: ['Éviter le surmenage', 'Support psychologique', 'Consultation spécialisée']
        }
      },
      {
        name: 'Baisse du système immunitaire',
        description: 'Affaiblissement des défenses immunitaires',
        severity: 'HIGH',
        category: 'IMMUNOLOGICAL',
        symptoms: ['Infections fréquentes', 'Cicatrisation lente', 'Fatigue'],
        advice: {
          recommendations: ['Régime équilibré', 'Supplémentation vitamines', 'Repos'],
          precautions: ['Éviter les infections', 'Surveillance médicale', 'Consultation immunologue']
        }
      },
      {
        name: 'Fibrome / Kyste / Myome',
        description: 'Tumeurs bénignes de l\'utérus',
        severity: 'MODERATE',
        category: 'GYNECOLOGICAL',
        symptoms: ['Douleurs pelviennes', 'Règles abondantes', 'Gonflement du bas-ventre', 'Douleur pendant les rapports'],
        advice: {
          recommendations: ['Consultation gynécologue', 'Surveillance régulière', 'Traitement hormonal'],
          precautions: ['Surveillance des saignements', 'Consultation si aggravation', 'Support psychologique']
        }
      },
      {
        name: 'Hernie / Hydrocèle',
        description: 'Protrusion d\'organes ou accumulation de liquide',
        severity: 'MODERATE',
        category: 'SURGICAL',
        symptoms: ['Grosseur à l\'aine', 'Grosseur aux testicules', 'Douleur', 'Gêne en position debout'],
        advice: {
          recommendations: ['Consultation chirurgien', 'Surveillance', 'Éviter les efforts'],
          precautions: ['Ne pas pousser', 'Surveillance de la taille', 'Consultation si aggravation']
        }
      },
      {
        name: 'Maladies virales (SIDA, choléra, COVID, etc.)',
        description: 'Infections virales diverses',
        severity: 'HIGH',
        category: 'INFECTIOUS',
        symptoms: ['Fièvre', 'Douleurs musculaires', 'Fatigue', 'Diarrhée', 'Toux'],
        advice: {
          recommendations: ['Consultation infectiologue', 'Traitement antiviral', 'Isolement'],
          precautions: ['Protection', 'Vaccination', 'Surveillance rapprochée']
        }
      },
      {
        name: 'Épine calcanéenne',
        description: 'Excroissance osseuse sous le talon',
        severity: 'LOW',
        category: 'ORTHOPEDIC',
        symptoms: ['Douleur au talon', 'Sensation de piqûre sous le pied'],
        advice: {
          recommendations: ['Semelles orthopédiques', 'Étirements', 'Anti-inflammatoires'],
          precautions: ['Éviter la marche prolongée', 'Chaussures adaptées', 'Consultation podologue']
        }
      }
    ];

    for (const pathologyData of pathologies) {
      const { symptoms: symptomNames, ...pathologyInfo } = pathologyData;
      
      const pathology = await prisma.pathology.create({
        data: {
          ...pathologyInfo,
          symptoms: symptomNames,
          advice: pathologyInfo.advice
        }
      });
    }

    console.log(`✅ ${pathologies.length} pathologies créées avec leurs symptômes`);

    // Créer les produits AFRIQUADIS
    console.log('💊 Création des produits AFRIQUADIS...');
    
    const products = await Promise.all([
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS VITAL',
          description: 'Complément alimentaire pour renforcer le système immunitaire',
          price: 15000,
          category: 'IMMUNITY',
          stock: 100,
          imageUrl: '/products/vital.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS CARDIO',
          description: 'Supplément pour la santé cardiovasculaire',
          price: 18000,
          category: 'CARDIOVASCULAR',
          stock: 75,
          imageUrl: '/products/cardio.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS DIABET',
          description: 'Produit naturel pour réguler la glycémie',
          price: 20000,
          category: 'DIABETES',
          stock: 60,
          imageUrl: '/products/diabet.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS PROSTATE',
          description: 'Remède naturel pour les problèmes de prostate',
          price: 22000,
          category: 'PROSTATE',
          stock: 50,
          imageUrl: '/products/prostate.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS VISION',
          description: 'Complément pour améliorer la vision',
          price: 16000,
          category: 'VISION',
          stock: 80,
          imageUrl: '/products/vision.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS ENERGY',
          description: 'Booster d\'énergie naturel',
          price: 12000,
          category: 'ENERGY',
          stock: 90,
          imageUrl: '/products/energy.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS DIGEST',
          description: 'Aide à la digestion et santé intestinale',
          price: 14000,
          category: 'DIGESTIVE',
          stock: 85,
          imageUrl: '/products/digest.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS JOINT',
          description: 'Soulagement des douleurs articulaires',
          price: 17000,
          category: 'JOINT',
          stock: 70,
          imageUrl: '/products/joint.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS SLEEP',
          description: 'Aide au sommeil naturel',
          price: 13000,
          category: 'SLEEP',
          stock: 95,
          imageUrl: '/products/sleep.jpg'
        }
      }),
      prisma.product.create({
        data: {
          name: 'AFRIQUADIS DETOX',
          description: 'Détoxification naturelle du corps',
          price: 19000,
          category: 'DETOX',
          stock: 65,
          imageUrl: '/products/detox.jpg'
        }
      })
    ]);

    console.log(`✅ ${products.length} produits AFRIQUADIS créés`);

    console.log('✅ Diagnostics de test ignorés pour l\'instant');

    console.log('🎉 Seeding terminé avec succès !');
    console.log('\n📊 Statistiques :');
    console.log(`- ${users.length} utilisateurs`);
    console.log(`- ${symptoms.length} symptômes`);
    console.log(`- ${pathologies.length} pathologies`);
    console.log(`- ${products.length} produits AFRIQUADIS`);

  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((error) => {
    console.error('💥 Erreur fatale:', error);
    process.exit(1);
  });
