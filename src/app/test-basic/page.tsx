export default function TestPage() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1 style={{ color: '#333', fontSize: '24px', marginBottom: '20px' }}>
        Test Page - AFRIQUADIS
      </h1>
      <p style={{ color: '#666', fontSize: '16px', marginBottom: '20px' }}>
        Si vous voyez cette page, Next.js fonctionne correctement.
      </p>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#333', fontSize: '18px', marginBottom: '10px' }}>Informations de test :</h2>
        <ul style={{ color: '#666', fontSize: '14px' }}>
          <li>✅ Next.js fonctionne</li>
          <li>✅ CSS inline fonctionne</li>
          <li>✅ Page se charge</li>
        </ul>
      </div>
    </div>
  );
}
