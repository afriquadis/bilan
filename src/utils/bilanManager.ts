export interface Bilan {
  id: string;
  patientInfo: {
    name: string;
    age: string;
    gender: string;
    phone: string;
    weight: string;
    height: string;
    medicalHistory: string;
    allergies: string;
    currentMedications: string;
  };
  selectedSymptoms: string[];
  diagnosticResults: any[];
  timestamp: string;
  symptomsList: string[];
}

export const saveBilan = (bilan: Bilan): boolean => {
  try {
    // Sauvegarder dans localStorage
    const savedBilans = JSON.parse(localStorage.getItem('afriquadis-bilans') || '[]');
    savedBilans.push(bilan);
    localStorage.setItem('afriquadis-bilans', JSON.stringify(savedBilans));
    
    return true;
  } catch (error) {
    console.error('Erreur lors de la sauvegarde du bilan:', error);
    return false;
  }
};

export const getBilans = (): Bilan[] => {
  try {
    return JSON.parse(localStorage.getItem('afriquadis-bilans') || '[]');
  } catch (error) {
    console.error('Erreur lors de la récupération des bilans:', error);
    return [];
  }
};

export const deleteBilan = (bilanId: string): boolean => {
  try {
    const savedBilans = JSON.parse(localStorage.getItem('afriquadis-bilans') || '[]');
    const filteredBilans = savedBilans.filter((bilan: Bilan) => bilan.id !== bilanId);
    localStorage.setItem('afriquadis-bilans', JSON.stringify(filteredBilans));
    
    return true;
  } catch (error) {
    console.error('Erreur lors de la suppression du bilan:', error);
    return false;
  }
};

export const exportBilansToJSON = (): void => {
  try {
    const bilans = getBilans();
    const dataStr = JSON.stringify(bilans, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `bilans-afriquadis-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  } catch (error) {
    console.error('Erreur lors de l\'export des bilans:', error);
  }
};
