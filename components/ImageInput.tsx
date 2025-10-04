
import React, { useRef, useCallback } from 'react';
import type { ImageData } from '../types';

interface ImageInputProps {
  onImageSelect: (imageData: ImageData) => void;
  originalImage: ImageData | null;
}

const fileToImageData = (file: File): Promise<ImageData> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve({ file, base64: reader.result as string });
        reader.onerror = (error) => reject(error);
    });
};

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);


export const ImageInput: React.FC<ImageInputProps> = ({ onImageSelect, originalImage }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            try {
                const imageData = await fileToImageData(file);
                onImageSelect(imageData);
            } catch (error) {
                console.error("Error reading file:", error);
            }
        }
    }, [onImageSelect]);

    const handleDrop = useCallback(async (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            try {
                const imageData = await fileToImageData(file);
                onImageSelect(imageData);
            } catch (error) {
                console.error("Error reading file:", error);
            }
        }
    }, [onImageSelect]);

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="w-full">
            <label className="block text-sm font-medium text-gray-300 mb-2">1. Upload your Image</label>
            <div 
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="relative flex justify-center items-center w-full h-64 px-4  border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-800 hover:bg-gray-700/50 hover:border-indigo-500 transition-colors duration-300"
            >
                {originalImage ? (
                    <img src={originalImage.base64} alt="Original preview" className="object-contain h-full w-full rounded-md" />
                ) : (
                    <div className="text-center">
                        <UploadIcon />
                        <p className="mt-2 text-sm text-gray-400">
                            <span className="font-semibold text-indigo-400">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PNG, JPG, WEBP, etc.</p>
                    </div>
                )}
                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};
