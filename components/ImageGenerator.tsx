import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import Spinner from './Spinner';

const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [generatedImages, setGeneratedImages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async () => {
        if (!prompt) {
            setError('Please enter a prompt.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedImages([]);

        try {
            const results = await generateImage(prompt);
            setGeneratedImages(results);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="p-6 sm:p-10 min-h-[60vh] flex flex-col">
            {/* Input Section */}
            <div className="w-full max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold text-center text-gray-200">Describe the image you want to create</h3>
                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                     <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., 'A cute robot holding a red skateboard, cinematic 4k photo'"
                        className="w-full h-20 sm:h-auto p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-gray-200 resize-none"
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading || !prompt}
                        className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center shadow-lg"
                    >
                        {isLoading ? '...' : 'Generate'}
                    </button>
                </div>
            </div>

             {/* Output Section */}
            <div className="flex-grow mt-10 flex items-center justify-center">
                 {isLoading && <Spinner message="Generating image..."/>}
                 {error && <p className="text-red-400">{error}</p>}
                 {!isLoading && !error && generatedImages.length === 0 && (
                    <div className="text-center text-gray-500">
                        <p>Your generated images will appear here.</p>
                    </div>
                )}
                 {generatedImages.length > 0 && (
                    <div className="grid grid-cols-1 gap-6">
                        {generatedImages.map((imageSrc, index) => (
                             <div key={index} className="bg-gray-900/50 rounded-lg aspect-square flex items-center justify-center p-2 max-w-lg mx-auto">
                                <img src={imageSrc} alt={`Generated image ${index + 1}`} className="max-w-full max-h-full object-contain rounded-md" />
                            </div>
                        ))}
                    </div>
                 )}
            </div>
        </div>
    );
};

export default ImageGenerator;
