import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { editImage } from '../services/geminiService';
import Spinner from './Spinner';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};


const ImageEditor: React.FC = () => {
    const [sourceFile, setSourceFile] = useState<File | null>(null);
    const [sourceImage, setSourceImage] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = async (file: File) => {
        setSourceFile(file);
        setEditedImage(null);
        const base64 = await fileToBase64(file);
        setSourceImage(base64);
    };

    const handleSubmit = async () => {
        if (!sourceFile || !sourceImage || !prompt) {
            setError('Please upload an image and enter a prompt.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setEditedImage(null);

        try {
            const result = await editImage(sourceImage, sourceFile.type, prompt);
            setEditedImage(result);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="p-6 sm:p-10 min-h-[60vh]">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Panel: Controls */}
                <div className="lg:w-1/3 space-y-6">
                     <div>
                        <h3 className="text-lg font-semibold text-gray-200">1. Upload Image</h3>
                        <div className="mt-2">
                           <FileUpload onFileUpload={handleImageUpload} label="Drag & drop an image to edit" />
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold text-gray-200">2. Describe Your Edit</h3>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., 'Add a retro filter', 'Make the sky look like a sunset', 'Remove the person in the background'"
                            className="mt-2 w-full h-24 p-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-gray-200"
                        />
                    </div>
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading || !sourceFile || !prompt}
                        className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center shadow-lg"
                    >
                        {isLoading ? 'Applying Edit...' : 'Generate Edit'}
                    </button>
                </div>

                {/* Right Panel: Image Comparison */}
                <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="w-full">
                        <h4 className="text-center font-semibold mb-2 text-gray-400">Original</h4>
                         <div className="bg-gray-900/50 rounded-lg aspect-square flex items-center justify-center p-2">
                             {sourceImage ? <img src={sourceImage} alt="Original" className="max-w-full max-h-full object-contain rounded-md" /> : <p className="text-gray-500">Upload an image</p>}
                        </div>
                    </div>
                    <div className="w-full">
                        <h4 className="text-center font-semibold mb-2 text-gray-400">Edited</h4>
                        <div className="bg-gray-900/50 rounded-lg aspect-square flex items-center justify-center p-2">
                             {isLoading && <Spinner message="Editing image..."/>}
                            {error && <p className="text-red-400">{error}</p>}
                            {editedImage && <img src={editedImage} alt="Edited" className="max-w-full max-h-full object-contain rounded-md" />}
                            {!isLoading && !error && !editedImage && <p className="text-gray-500">Your edited image will appear here</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageEditor;
