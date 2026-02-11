
import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisOutputProps {
  result: AnalysisResult | null;
  error: string | null;
}

const AnalysisOutput: React.FC<AnalysisOutputProps> = ({ result, error }) => {
  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error:</strong>
        <span className="block sm:inline ml-2">{error}</span>
      </div>
    );
  }

  if (!result) {
    return null; // Or a placeholder message like "No analysis yet"
  }

  return (
    <div className="space-y-8 mt-8 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-6 text-center">Resultados del Análisis</h2>

      <section>
        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.01 12.01 0 003 12c0 2.755 4.298 5.619 8.552 7.024 1.05.352 2.158.352 3.209 0C17.702 17.619 22 14.755 22 12c0-1.01-.22-1.97-.604-2.858z"></path>
          </svg>
          1. Diagnóstico Energético
        </h3>
        <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">{result.diagnosticoEnergetico}</p>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V9m0 3v2m0 3.99V21m-4.78-4.78l-.707.707M16.78 16.78l.707.707M9.22 9.22l-.707-.707M16.78 7.22l.707-.707M5 12H3m18 0h-2.004M7 5.07l-.707-.707M17 18.93l.707.707"></path>
          </svg>
          2. Propuesta de "Smart Home" (Hardware)
        </h3>
        <div className="text-gray-700 leading-relaxed text-lg">
          <ul className="list-disc list-inside space-y-2 pl-4 whitespace-pre-line">
            {result.propuestaSmartHome.split('\n').map((item, index) => (
              item.trim() && <li key={index} className="text-gray-700">{item.trim()}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
          </svg>
          3. Estimación de Impacto
        </h3>
        <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">{result.estimacionImpacto}</p>
      </section>
    </div>
  );
};

export default AnalysisOutput;
    