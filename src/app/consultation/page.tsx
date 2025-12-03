import DrAfriHealth from '@/components/DrAfriHealth';
import AppShell from '@/components/AppShell';

export const metadata = {
  title: 'Consultation Virtuelle Dr. AfriHealth - AFRIQUADIS',
  description: 'Consultation médicale virtuelle personnalisée avec Dr. AfriHealth et recommandations de produits AFRIQUADIS',
};

export default function ConsultationPage() {
  return (
    <AppShell>
      <DrAfriHealth />
    </AppShell>
  );
}
