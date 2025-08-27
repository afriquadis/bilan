'use client';

const SimpleGradientTest: React.FC = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          🎨 Test Simple des Dégradés AFRIQUADIS
        </h1>

        {/* Test des dégradés inspirés des images */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700 text-center">
            🌟 Dégradés Inspirés des Images Partagées
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dégradé Klook */}
            <div className="bg-gradient-klook h-48 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Klook</h3>
                <p className="text-sm opacity-90">Violet/Rose → Bleu</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-klook</p>
              </div>
            </div>

            {/* Dégradé Experience */}
            <div className="bg-gradient-experience h-48 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Experience</h3>
                <p className="text-sm opacity-90">Bleu → Orange/Jaune</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-experience</p>
              </div>
            </div>

            {/* Dégradé Mobile App */}
            <div className="bg-gradient-mobile-app h-48 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Mobile App</h3>
                <p className="text-sm opacity-90">Violet clair → Bleu foncé</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-mobile-app</p>
              </div>
            </div>

            {/* Dégradé Modern UI */}
            <div className="bg-gradient-modern-ui h-48 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Modern UI</h3>
                <p className="text-sm opacity-90">Rose pastel → Bleu profond</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-modern-ui</p>
              </div>
            </div>
          </div>
        </div>

        {/* Test des dégradés existants */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700 text-center">
            🎯 Dégradés Existants (pour comparaison)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-primary h-48 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Principal</h3>
                <p className="text-sm opacity-90">Orange → Bleu</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-primary</p>
              </div>
            </div>

            <div className="bg-gradient-green h-48 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Vert</h3>
                <p className="text-sm opacity-90">Vert émeraude</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-green</p>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 text-center">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">ℹ️ Instructions de Test</h3>
          <p className="text-blue-700 text-sm">
            Si vous voyez des rectangles gris au lieu de dégradés colorés, 
            cela signifie que Tailwind CSS n'a pas encore recompilé les nouvelles classes.
            <br />
            <strong>Solution :</strong> Attendez que le serveur redémarre complètement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimpleGradientTest;
