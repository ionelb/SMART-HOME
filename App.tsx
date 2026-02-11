
import React, { useState, useCallback, useEffect } from 'react';
import UserInputForm from './components/UserInputForm';
import AnalysisOutput from './components/AnalysisOutput';
import { getSmartHomeAnalysis } from './services/geminiService';
import { AnalysisResult } from './types';

// Declare window.aistudio for API key selection
// The `window.aistudio` object is assumed to be pre-configured and globally available.
// Removing this `declare global` block to resolve type conflicts if it's declared elsewhere.


const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiKeySelected, setIsApiKeySelected] = useState<boolean>(false);

  // Function to check and prompt for API key selection
  const checkApiKey = useCallback(async () => {
    if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setIsApiKeySelected(selected);
      if (!selected) {
        setError("Por favor, selecciona una clave API para continuar. (Necesitarás una clave de un proyecto de GCP con facturación habilitada).");
      }
    } else {
      setIsApiKeySelected(true); // Assume API key is available in other environments
    }
  }, []);

  useEffect(() => {
    checkApiKey();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  const handleFormSubmit = useCallback(async (description: string) => {
    if (!isApiKeySelected && window.aistudio && window.aistudio.openSelectKey) {
      setError("Por favor, selecciona una clave API para continuar antes de realizar la consulta.");
      await window.aistudio.openSelectKey();
      // Assume selection was successful and proceed, mitigating race condition.
      setIsApiKeySelected(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null); // Clear previous results

    try {
      const result = await getSmartHomeAnalysis(description);
      setAnalysisResult(result);
    } catch (err: any) {
      console.error("Failed to get analysis:", err);
      let errorMessage = "Ocurrió un error inesperado al obtener el análisis.";
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      if (errorMessage.includes("Requested entity was not found.")) {
        // Specific handling for API key issues as per guidelines
        setError("Error de autenticación. Por favor, selecciona nuevamente tu clave API y asegúrate de que esté configurada correctamente para los modelos Gemini 3 (facturación habilitada).");
        if (window.aistudio && window.aistudio.openSelectKey) {
          window.aistudio.openSelectKey(); // Prompt again
          setIsApiKeySelected(false); // Reset state as key might be invalid
        }
      } else {
        setError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  }, [isApiKeySelected]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 md:p-10 flex flex-col items-center justify-start">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 text-center leading-tight">
        <span className="text-blue-600">Smart Home</span> Energy Architect
      </h1>
      <p className="text-xl text-gray-600 mb-10 text-center max-w-2xl">
        Describe tu vivienda y te proporcionaremos un diagnóstico energético, una propuesta de domótica personalizada y una estimación de impacto.
      </p>

      {!isApiKeySelected && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative mb-6 text-center">
          <strong className="font-bold">Atención:</strong>
          <span className="block sm:inline ml-2">
            Necesitas seleccionar una clave API. Por favor, haz clic <button onClick={() => window.aistudio.openSelectKey().then(() => setIsApiKeySelected(true))} className="underline font-semibold text-yellow-800 hover:text-yellow-900">aquí</button> para abrir el selector de clave API.
            Asegúrate de que provenga de un proyecto de GCP con facturación habilitada.
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-600 hover:underline">
              (Documentación de facturación)
            </a>
          </span>
        </div>
      )}

      <div className="w-full max-w-3xl">
        <UserInputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        <AnalysisOutput result={analysisResult} error={error} />
      </div>

      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Smart Home Energy Architect. Powered by Google Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;