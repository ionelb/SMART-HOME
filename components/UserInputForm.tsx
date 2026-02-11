
import React, { useState } from 'react';

interface UserInputFormProps {
  onSubmit: (description: string) => void;
  isLoading: boolean;
}

const UserInputForm: React.FC<UserInputFormProps> = ({ onSubmit, isLoading }) => {
  const [description, setDescription] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim() && !isLoading) {
      onSubmit(description);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-8">
      <div>
        <label htmlFor="homeDescription" className="block text-gray-700 text-lg font-semibold mb-2">
          Describe tu vivienda o problema de consumo:
        </label>
        <textarea
          id="homeDescription"
          rows={6}
          className="w-full p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-y"
          placeholder="Ej: 'Mi apartamento es de 80m², construido en los años 70. Las ventanas son de aluminio simple y siento corrientes de aire en invierno. La factura de calefacción es muy alta. Me gustaría modernizarlo para ahorrar energía y tener más confort.'"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
        ></textarea>
      </div>
      <button
        type="submit"
        className={`w-full py-3 px-6 rounded-md text-white font-bold transition duration-300 ease-in-out
          ${isLoading
            ? 'bg-blue-300 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75'
          }`}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analizando...
          </span>
        ) : (
          'Obtener Solución de Domótica'
        )}
      </button>
    </form>
  );
};

export default UserInputForm;
    