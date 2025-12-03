import pathologiesData from '@/data/pathologies-enrichies.json';
import symptomesData from '@/data/symptomes-enrichis.json';

// Types améliorés
export interface SymptomData {
  id: string;
  nom: string;
  categorie: string;
  severite: 'leger' | 'modere' | 'severe';
  frequence: number;
  urgence: boolean;
  synonymes: string[];
  tags: string[];
}

export interface PathologyData {
  id: string;
  nom: string;
  description: string;
  symptomes_principaux: string[];
  symptomes_secondaires: string[];
  gravite: 'leger' | 'modere' | 'severe' | 'critique';
  prevalence: number;
  urgence_medicale: boolean;
  produits_recommandes: string[];
  conseils: string[];
  diagnostic_differentiel: string[];
}

export interface DiagnosticResultOptimized {
  pathologie: PathologyData;
  score_confiance: number;
  symptomes_matches: string[];
  symptomes_manquants: string[];
  niveau_urgence: 'bas' | 'moyen' | 'eleve' | 'critique';
  recommandations: {
    immediate: string[];
    suivi_medical: string[];
    produits_naturels: string[];
    mode_vie: string[];
  };
  diagnostic_differentiel: PathologyData[];
  fiabilite: {
    score: number;
    facteurs_positifs: string[];
    facteurs_negatifs: string[];
  };
}

export interface AnalysisContext {
  patient?: {
    age?: number;
    genre?: 'M' | 'F' | 'Autre';
    antecedents?: string[];
    medicaments?: string[];
  };
  duree_symptomes?: string;
  facteurs_declenchants?: string[];
  environnement?: string;
  preferences?: {
    approche_naturelle?: boolean;
    urgence_percue?: number;
  };
}

// Cache pour les calculs
const calculationCache = new Map<string, DiagnosticResultOptimized[]>();
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

// Système de scoring amélioré
class AdvancedScoringEngine {
  private symptomWeights: Map<string, number> = new Map();
  private pathologyProfiles: Map<string, any> = new Map();

  constructor() {
    this.initializeWeights();
    this.buildPathologyProfiles();
  }

  private initializeWeights() {
    // Pondération basée sur la sévérité et la spécificité
    const weights = {
      // Symptômes critiques
      'difficulte_respirer': 10,
      'douleur_thoracique': 9,
      'perte_conscience': 10,
      'fievre_elevee': 8,
      
      // Symptômes spécifiques
      'eruption_cutanee': 7,
      'troubles_vision': 8,
      'convulsions': 9,
      
      // Symptômes modérés
      'fatigue': 5,
      'maux_tete': 6,
      'nausees': 6,
      
      // Symptômes généraux
      'stress': 3,
      'troubles_sommeil': 4,
      'appetit_reduit': 4
    };

    Object.entries(weights).forEach(([symptom, weight]) => {
      this.symptomWeights.set(symptom, weight);
    });
  }

  private buildPathologyProfiles() {
    (pathologiesData as any).pathologies?.forEach((pathology: any) => {
      const profile = {
        symptomes_obligatoires: pathology.symptomes_principaux.slice(0, 2),
        symptomes_supportifs: [...pathology.symptomes_principaux.slice(2), ...pathology.symptomes_secondaires],
        score_base: this.calculateBaseScore(pathology),
        facteurs_urgence: this.extractUrgencyFactors(pathology)
      };
      this.pathologyProfiles.set(pathology.id, profile);
    });
  }

  private calculateBaseScore(pathology: any): number {
    let score = 50; // Score de base

    // Ajuster selon la prévalence
    if (pathology.prevalence) {
      score += Math.log(pathology.prevalence * 100) * 5;
    }

    // Ajuster selon la gravité
    const gravityMultiplier = {
      'leger': 1.0,
      'modere': 1.2,
      'severe': 1.5,
      'critique': 2.0
    };
    const grav = (pathology as any).gravite as keyof typeof gravityMultiplier;
    score *= gravityMultiplier[grav] ?? 1.0;

    return Math.min(score, 100);
  }

  private extractUrgencyFactors(pathology: any): string[] {
    const urgencyKeywords = [
      'urgence', 'emergency', 'immédiat', 'critique',
      'hospitalisation', 'médecin', 'consultation'
    ];
    
    const factors: string[] = [];
    
    if (pathology.urgence_medicale) {
      factors.push('consultation_medicale_urgente');
    }
    
    pathology.conseils?.forEach((conseil: string) => {
      urgencyKeywords.forEach(keyword => {
        if (conseil.toLowerCase().includes(keyword)) {
          factors.push(conseil.substring(0, 50));
        }
      });
    });

    return factors;
  }

  public calculatePathologyScore(
    pathology: PathologyData, 
    selectedSymptoms: string[], 
    context: AnalysisContext = {}
  ): DiagnosticResultOptimized {
    const profile = this.pathologyProfiles.get(pathology.id);
    let score = profile?.score_base || 50;
    
    // Calcul des matches
    const symptomesMatches = this.findSymptomMatches(pathology, selectedSymptoms);
    const symptomesManquants = this.findMissingSymptoms(pathology, selectedSymptoms);
    
    // Score basé sur les symptômes
    const symptomScore = this.calculateSymptomScore(symptomesMatches, pathology);
    score = (score + symptomScore) / 2;
    
    // Ajustements contextuels
    score = this.applyContextualAdjustments(score, pathology, context);
    
    // Calcul du niveau d'urgence
    const niveauUrgence = this.calculateUrgencyLevel(pathology, symptomesMatches, context);
    
    // Recommandations personnalisées
    const recommandations = this.generateRecommendations(pathology, symptomesMatches, context);
    
    // Diagnostic différentiel
    const diagnosticDifferentiel = this.findDifferentialDiagnosis(pathology, selectedSymptoms);
    
    // Évaluation de la fiabilité
    const fiabilite = this.assessReliability(score, symptomesMatches, symptomesManquants, context);

    return {
      pathologie: pathology,
      score_confiance: Math.round(score),
      symptomes_matches: symptomesMatches,
      symptomes_manquants: symptomesManquants,
      niveau_urgence: niveauUrgence,
      recommandations,
      diagnostic_differentiel: diagnosticDifferentiel,
      fiabilite
    };
  }

  private findSymptomMatches(pathology: PathologyData, selectedSymptoms: string[]): string[] {
    const allPathologySymptoms = [
      ...pathology.symptomes_principaux,
      ...pathology.symptomes_secondaires
    ];

    return selectedSymptoms.filter(symptom => 
      allPathologySymptoms.some(pathSymptom => 
        this.areSymptomsSimilar(symptom, pathSymptom)
      )
    );
  }

  private areSymptomsSimilar(symptom1: string, symptom2: string): boolean {
    // Normalisation et comparaison
    const normalize = (s: string) => s.toLowerCase()
      .replace(/[èéêë]/g, 'e')
      .replace(/[àáâä]/g, 'a')
      .replace(/[ùúûü]/g, 'u')
      .replace(/[ìíîï]/g, 'i')
      .replace(/[òóôö]/g, 'o')
      .replace(/[^a-z]/g, '');

    const norm1 = normalize(symptom1);
    const norm2 = normalize(symptom2);

    // Correspondance exacte
    if (norm1 === norm2) return true;

    // Correspondance partielle (si l'un contient l'autre)
    if (norm1.includes(norm2) || norm2.includes(norm1)) return true;

    // Utilisation de synonymes (à implémenter avec une base de données de synonymes)
    return this.checkSynonyms(norm1, norm2);
  }

  private checkSynonyms(symptom1: string, symptom2: string): boolean {
    const synonymGroups = [
      ['fatigue', 'epuisement', 'asthenie', 'faiblesse'],
      ['douleur', 'mal', 'souffrance', 'gene'],
      ['fievre', 'temperature', 'hyperthermie'],
      ['nausee', 'enviedevrmir', 'malcoeur'],
      ['diarrhee', 'selles', 'intestins', 'transit'],
      ['toux', 'expectoration', 'crachat']
    ];

    for (const group of synonymGroups) {
      if (group.includes(symptom1) && group.includes(symptom2)) {
        return true;
      }
    }

    return false;
  }

  private findMissingSymptoms(pathology: PathologyData, selectedSymptoms: string[]): string[] {
    return pathology.symptomes_principaux.filter(symptom => 
      !selectedSymptoms.some(selected => 
        this.areSymptomsSimilar(symptom, selected)
      )
    );
  }

  private calculateSymptomScore(matches: string[], pathology: PathologyData): number {
    if (matches.length === 0) return 0;

    const totalSymptoms = pathology.symptomes_principaux.length + pathology.symptomes_secondaires.length;
    const principalMatches = matches.filter(match => 
      pathology.symptomes_principaux.some(principal => 
        this.areSymptomsSimilar(match, principal)
      )
    );

    // Score pondéré : symptômes principaux comptent double
    const score = (principalMatches.length * 2 + (matches.length - principalMatches.length)) / 
                  (pathology.symptomes_principaux.length * 2 + pathology.symptomes_secondaires.length) * 100;

    return Math.min(score, 100);
  }

  private applyContextualAdjustments(
    score: number, 
    pathology: PathologyData, 
    context: AnalysisContext
  ): number {
    let adjustedScore = score;

    // Ajustement par âge
    if (context.patient?.age) {
      const ageFactors = this.getAgeFactors(pathology.id, context.patient.age);
      adjustedScore *= ageFactors;
    }

    // Ajustement par genre
    if (context.patient?.genre) {
      const genderFactors = this.getGenderFactors(pathology.id, context.patient.genre);
      adjustedScore *= genderFactors;
    }

    // Ajustement par durée des symptômes
    if (context.duree_symptomes) {
      const durationFactors = this.getDurationFactors(pathology.id, context.duree_symptomes);
      adjustedScore *= durationFactors;
    }

    return Math.max(0, Math.min(100, adjustedScore));
  }

  private getAgeFactors(pathologyId: string, age: number): number {
    // Facteurs d'âge spécifiques à certaines pathologies
    const ageAdjustments: Record<string, (age: number) => number> = {
      'arthrose': (age) => age > 50 ? 1.3 : 0.7,
      'hypertension': (age) => age > 40 ? 1.2 : 0.8,
      'diabete_type2': (age) => age > 45 ? 1.4 : 0.6,
      'osteoporose': (age) => age > 60 ? 1.5 : 0.5,
      'acne': (age) => age < 25 ? 1.4 : 0.6
    };

    return ageAdjustments[pathologyId]?.(age) || 1.0;
  }

  private getGenderFactors(pathologyId: string, gender: string): number {
    const genderAdjustments: Record<string, Record<string, number>> = {
      'osteoporose': { 'F': 1.3, 'M': 0.8 },
      'migraine': { 'F': 1.2, 'M': 0.9 },
      'fibromyalgie': { 'F': 1.4, 'M': 0.7 },
      'depression': { 'F': 1.1, 'M': 0.9 }
    };

    return genderAdjustments[pathologyId]?.[gender] || 1.0;
  }

  private getDurationFactors(pathologyId: string, duration: string): number {
    // Ajustements basés sur la durée (aigu vs chronique)
    const chroniques = ['arthrose', 'fibromyalgie', 'diabete', 'hypertension'];
    const aigus = ['grippe', 'gastroenterite', 'infection_urinaire'];

    if (duration.includes('semaine') || duration.includes('mois')) {
      return chroniques.includes(pathologyId) ? 1.2 : 0.9;
    } else if (duration.includes('jour') || duration.includes('heure')) {
      return aigus.includes(pathologyId) ? 1.3 : 0.8;
    }

    return 1.0;
  }

  private calculateUrgencyLevel(
    pathology: PathologyData, 
    matches: string[], 
    context: AnalysisContext
  ): 'bas' | 'moyen' | 'eleve' | 'critique' {
    let urgencyScore = 0;

    // Urgence médicale flaggée
    if (pathology.urgence_medicale) {
      urgencyScore += 30;
    }

    // Gravité de la pathologie
    const gravityScores = { 'leger': 5, 'modere': 15, 'severe': 25, 'critique': 40 };
    urgencyScore += gravityScores[pathology.gravite] || 0;

    // Symptômes d'urgence
    const urgentSymptoms = [
      'difficulte_respirer', 'douleur_thoracique', 'perte_conscience',
      'convulsions', 'fievre_elevee', 'saignements'
    ];
    
    const urgentMatches = matches.filter(symptom => 
      urgentSymptoms.some(urgent => this.areSymptomsSimilar(symptom, urgent))
    );
    urgencyScore += urgentMatches.length * 10;

    // Facteurs contextuels
    if (context.patient?.age && (context.patient.age < 2 || context.patient.age > 75)) {
      urgencyScore += 10;
    }

    if (context.preferences?.urgence_percue && context.preferences.urgence_percue > 7) {
      urgencyScore += 15;
    }

    // Classification
    if (urgencyScore >= 50) return 'critique';
    if (urgencyScore >= 35) return 'eleve';
    if (urgencyScore >= 20) return 'moyen';
    return 'bas';
  }

  private generateRecommendations(
    pathology: PathologyData, 
    matches: string[], 
    context: AnalysisContext
  ) {
    const recommandations = {
      immediate: [] as string[],
      suivi_medical: [] as string[],
      produits_naturels: [] as string[],
      mode_vie: [] as string[]
    };

    // Recommandations immédiates basées sur l'urgence
    if (pathology.urgence_medicale) {
      recommandations.immediate.push(
        "🚨 Consultez immédiatement un médecin ou les urgences",
        "📞 En cas d'urgence vitale, appelez le 15 (SAMU)"
      );
    }

    // Recommandations de suivi médical
    if (pathology.gravite === 'severe' || pathology.gravite === 'critique') {
      recommandations.suivi_medical.push(
        "📅 Planifiez une consultation médicale dans les 24-48h",
        "🔄 Surveillance régulière de l'évolution des symptômes"
      );
    }

    // Produits naturels AFRIQUADIS
    if (pathology.produits_recommandes) {
      recommandations.produits_naturels.push(
        ...pathology.produits_recommandes.map(produit => `🌿 ${produit}`)
      );
    }

    // Conseils mode de vie
    recommandations.mode_vie.push(
      "💧 Maintenir une bonne hydratation",
      "😴 Privilégier un repos suffisant",
      "🥗 Adopter une alimentation équilibrée"
    );

    // Personnalisation selon le contexte
    if (context.preferences?.approche_naturelle) {
      recommandations.produits_naturels.unshift(
        "🌱 Approche naturelle privilégiée selon vos préférences"
      );
    }

    return recommandations;
  }

  private findDifferentialDiagnosis(pathology: PathologyData, selectedSymptoms: string[]): PathologyData[] {
    const list = (((pathologiesData as any).pathologies || []) as unknown) as PathologyData[];
    return list
      .filter((p: PathologyData) => p.id !== pathology.id)
      .filter((p: PathologyData) => {
        const commonSymptoms = this.findSymptomMatches(p, selectedSymptoms);
        return commonSymptoms.length >= 2;
      })
      .sort((a: PathologyData, b: PathologyData) => {
        const scoreA = this.findSymptomMatches(a, selectedSymptoms).length;
        const scoreB = this.findSymptomMatches(b, selectedSymptoms).length;
        return scoreB - scoreA;
      })
      .slice(0, 3) as PathologyData[];
  }

  private assessReliability(
    score: number, 
    matches: string[], 
    missing: string[], 
    context: AnalysisContext
  ) {
    let reliabilityScore = score;
    const facteurs_positifs: string[] = [];
    const facteurs_negatifs: string[] = [];

    // Facteurs positifs
    if (matches.length >= 3) {
      facteurs_positifs.push(`${matches.length} symptômes concordants`);
      reliabilityScore += 10;
    }

    if (context.patient?.age && context.patient?.genre) {
      facteurs_positifs.push("Informations patient complètes");
      reliabilityScore += 5;
    }

    if (context.duree_symptomes) {
      facteurs_positifs.push("Durée des symptômes précisée");
      reliabilityScore += 5;
    }

    // Facteurs négatifs
    if (missing.length > matches.length) {
      facteurs_negatifs.push(`${missing.length} symptômes principaux absents`);
      reliabilityScore -= 15;
    }

    if (matches.length < 2) {
      facteurs_negatifs.push("Peu de symptômes concordants");
      reliabilityScore -= 10;
    }

    return {
      score: Math.max(0, Math.min(100, reliabilityScore)),
      facteurs_positifs,
      facteurs_negatifs
    };
  }
}

// Instance globale du moteur
const scoringEngine = new AdvancedScoringEngine();

// Fonction principale optimisée
export async function runOptimizedDiagnostic(
  selectedSymptoms: string[], 
  context: AnalysisContext = {}
): Promise<DiagnosticResultOptimized[]> {
  try {
    // Vérification du cache
    const cacheKey = JSON.stringify({ symptoms: selectedSymptoms.sort(), context });
    const cached = calculationCache.get(cacheKey);
    
    if (cached) {
      console.log('🚀 Résultat servi depuis le cache');
      return cached;
    }

    // Validation des entrées
    if (!selectedSymptoms || selectedSymptoms.length === 0) {
      throw new Error('Aucun symptôme sélectionné');
    }

    if (selectedSymptoms.length > 20) {
      console.warn('⚠️ Nombre de symptômes élevé, optimisation recommandée');
    }

    // Préparation des données
    console.time('Diagnostic calculation');
    
    const results: DiagnosticResultOptimized[] = [];
    
    // Traitement parallèle des pathologies par chunks
    const pathologyChunks = chunkArray(((pathologiesData as any).pathologies || []) as any[], 10);
    
    for (const chunk of pathologyChunks) {
      const chunkResults = await Promise.all(
        chunk.map(pathology => 
          scoringEngine.calculatePathologyScore(pathology as PathologyData, selectedSymptoms, context)
        )
      );
      results.push(...chunkResults);
    }

    // Filtrage et tri des résultats
    const filteredResults = results
      .filter(result => result.score_confiance >= 20) // Seuil minimum
      .sort((a, b) => b.score_confiance - a.score_confiance)
      .slice(0, 8); // Top 8 résultats

    console.timeEnd('Diagnostic calculation');
    console.log(`📊 ${filteredResults.length} pathologies analysées avec succès`);

    // Mise en cache
    calculationCache.set(cacheKey, filteredResults);
    setTimeout(() => calculationCache.delete(cacheKey), CACHE_DURATION);

    // Logging pour analytics
    logDiagnosticAnalytics(selectedSymptoms, filteredResults, context);

    return filteredResults;

  } catch (error) {
    console.error('❌ Erreur lors du diagnostic optimisé:', error);
    
    // Fallback vers un diagnostic simple
    return generateFallbackDiagnostic(selectedSymptoms);
  }
}

// Fonctions utilitaires
function chunkArray<T>(array: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
}

function generateFallbackDiagnostic(selectedSymptoms: string[]): DiagnosticResultOptimized[] {
  console.log('🔄 Génération d\'un diagnostic de secours');
  
  // Diagnostic simple basé sur les symptômes les plus fréquents
  const commonPathologies = [
    'fatigue_chronique',
    'stress_anxiete', 
    'troubles_digestifs',
    'maux_tete',
    'troubles_sommeil'
  ];

  return commonPathologies.map((pathologyId, index) => ({
    pathologie: {
      id: pathologyId,
      nom: pathologyId.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: 'Pathologie courante nécessitant une évaluation approfondie',
      symptomes_principaux: selectedSymptoms.slice(0, 3),
      symptomes_secondaires: [],
      gravite: 'modere' as const,
      prevalence: 0.1 - (index * 0.02),
      urgence_medicale: false,
      produits_recommandes: ['Consultation médicale recommandée'],
      conseils: ['Suivre l\'évolution des symptômes'],
      diagnostic_differentiel: []
    } as PathologyData,
    score_confiance: 60 - (index * 10),
    symptomes_matches: selectedSymptoms.slice(0, 2),
    symptomes_manquants: [],
    niveau_urgence: 'moyen' as const,
    recommandations: {
      immediate: ['Surveillance des symptômes'],
      suivi_medical: ['Consultation si aggravation'],
      produits_naturels: ['Remèdes naturels disponibles'],
      mode_vie: ['Hygiène de vie adaptée']
    },
    diagnostic_differentiel: [],
    fiabilite: {
      score: 40,
      facteurs_positifs: ['Diagnostic de base'],
      facteurs_negatifs: ['Analyse simplifiée']
    }
  }));
}

function logDiagnosticAnalytics(
  symptoms: string[], 
  results: DiagnosticResultOptimized[], 
  context: AnalysisContext
) {
  if (process.env.NODE_ENV === 'production') {
    // En production, envoyer à un service d'analytics
    const analyticsData = {
      timestamp: new Date().toISOString(),
      symptom_count: symptoms.length,
      results_count: results.length,
      top_confidence: results[0]?.score_confiance || 0,
      has_context: Object.keys(context).length > 0,
      urgency_level: results[0]?.niveau_urgence || 'bas'
    };
    
    // fetch('/api/analytics/diagnostic', { method: 'POST', body: JSON.stringify(analyticsData) });
    console.log('📈 Analytics:', analyticsData);
  }
}

// Export des utilitaires pour les tests
export { AdvancedScoringEngine, calculationCache };
