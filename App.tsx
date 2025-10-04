
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageInput } from './components/ImageInput';
import { ResultDisplay } from './components/ResultDisplay';
import { editImageWithGemini } from './services/geminiService';
import { AppStatus } from './types';
import type { ImageData } from './types';

const MagicWandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M6.343 3.657A2 2 0 004.93 2.243L3.515 3.657a2 2 0 00-1.414 1.414L.687 6.485a2 2 0 001.414 3.414L3.515 8.5h.01L2.1 9.914a2 2 0 001.414 3.414l1.414-1.414a2 2 0 002.828 0l8.486-8.485a2 2 0 000-2.828L14.828.172a2 2 0 00-2.828 0L6.343 3.657zM15.536 5.879l-1.414-1.414 1.414-1.414a1 1 0 011.414 0l1.414 1.414a1 1 0 010 1.414l-1.414 1.414-1.414-1.414zM12.707 3.05l1.414 1.414-7.071 7.071-1.414-1.414 7.07-7.071z" />
    </svg>
);

const App: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<ImageData | null>(null);
    const [editedImageBase64, setEditedImageBase64] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = useCallback((imageData: ImageData) => {
        setOriginalImage(imageData);
        setEditedImageBase64(null);
        setStatus(AppStatus.IDLE);
        setError(null);
    }, []);

    const handleReset = useCallback(() => {
        setOriginalImage(null);
        setEditedImageBase64(null);
        setPrompt('');
        setStatus(AppStatus.IDLE);
        setError(null);
    }, []);

    const handleSubmit = async () => {
        if (!originalImage || !prompt) {
            setError("Please upload an image and enter a prompt.");
            setStatus(AppStatus.ERROR);
            return;
        }

        setStatus(AppStatus.PROCESSING);
        setError(null);
        setEditedImageBase64(null);

        try {
            const base64Data = originalImage.base64.split(',')[1];
            const mimeType = originalImage.file.type;
            
            const resultBase64 = await editImageWithGemini(base64Data, mimeType, prompt);
            
            setEditedImageBase64(`data:${mimeType};base64,${resultBase64}`);
            setStatus(AppStatus.SUCCESS);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
            setError(errorMessage);
            setStatus(AppStatus.ERROR);
        }
    };
    
    const isGenerateDisabled = status === AppStatus.PROCESSING || !originalImage || !prompt.trim();

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <div className="flex flex-col gap-6 bg-gray-800 p-6 rounded-lg shadow-xl">
                        <ImageInput onImageSelect={handleImageSelect} originalImage={originalImage} />

                        <div>
                            <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">2. Describe your edit</label>
                            <textarea
                                id="prompt"
                                rows={4}
                                className="block w-full bg-gray-900 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 placeholder-gray-500"
                                placeholder="e.g., 'make the sky a vibrant sunset', 'add a pirate hat to the cat', 'change the style to cyberpunk'"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                disabled={!originalImage}
                            />
                        </div>
                        
                        <button
                            onClick={handleSubmit}
                            disabled={isGenerateDisabled}
                            className="inline-flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
                        >
                            <MagicWandIcon />
                            Generate
                        </button>
                    </div>

                    <div className="lg:sticky lg:top-28">
                         <ResultDisplay 
                            status={status}
                            originalImageUrl={originalImage?.base64 || null}
                            editedImageUrl={editedImageBase64}
                            error={error}
                            onReset={handleReset}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
