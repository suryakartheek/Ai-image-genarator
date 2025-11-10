import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { generateMockup } from '../services/geminiService';
import Spinner from './Spinner';

const PRODUCT_TYPES = [
  { id: 'tshirt', name: 'White T-Shirt', description: 'a person wearing a plain white t-shirt, front view, studio lighting' },
  { id: 'mug', name: 'Coffee Mug', description: 'a white ceramic coffee mug on a clean wooden table' },
  { id: 'hoodie', name: 'Black Hoodie', description: 'a person wearing a plain black hoodie, front view, studio lighting' },
  { id: 'tote', name: 'Tote Bag', description: 'a canvas tote bag hanging against a neutral wall' },
];

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

const LogoMockupGenerator: React.FC = () => {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [selectedProduct, setSelectedProduct] = useState(PRODUCT_TYPES[0]);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogoUpload = (file: File) => {
    setLogoFile(file);
    setGeneratedImage(null);
  };

  const handleSubmit = async () => {
    if (!logoFile) {
      setError('Please upload a logo first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const logoBase64 = await fileToBase64(logoFile);
      const result = await generateMockup(logoBase64, logoFile.type, selectedProduct.description);
      setGeneratedImage(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 sm:p-10 min-h-[60vh] flex flex-col">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Panel: Controls */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-200">1. Upload Your Logo</h3>
            <div className="mt-2">
              <FileUpload onFileUpload={handleLogoUpload} label="Drag & drop your logo or click to browse" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-200">2. Select a Product</h3>
            <div className="mt-2 grid grid-cols-2 gap-4">
              {PRODUCT_TYPES.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`p-4 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${
                    selectedProduct.id === product.id ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                >
                  {product.name}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={isLoading || !logoFile}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center shadow-lg"
          >
            {isLoading ? 'Generating...' : 'Generate Mockup'}
          </button>
        </div>

        {/* Right Panel: Result */}
        <div className="bg-gray-900/50 rounded-lg aspect-square flex items-center justify-center p-4">
            {isLoading && <Spinner message="Creating your mockup..."/>}
            {error && <p className="text-red-400">{error}</p>}
            {generatedImage && (
                <img src={generatedImage} alt="Generated Mockup" className="max-w-full max-h-full object-contain rounded-md" />
            )}
            {!isLoading && !error && !generatedImage && (
                <div className="text-center text-gray-500">
                    <p>Your generated mockup will appear here.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default LogoMockupGenerator;
