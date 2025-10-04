
import React from 'react';
import { AppStatus } from '../types';
import { Loader } from './Loader';

interface ResultDisplayProps {
    status: AppStatus;
    originalImageUrl: string | null;
    editedImageUrl: string | null;
    error: string | null;
    onReset: () => void;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const ResetIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
    </svg>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ status, originalImageUrl, editedImageUrl, error, onReset }) => {

    const renderContent = () => {
        switch (status) {
            case AppStatus.PROCESSING:
                return <Loader />;
            case AppStatus.SUCCESS:
                if (!originalImageUrl || !editedImageUrl) return null;
                return (
                     <div className="w-full space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-300 mb-3 text-center">Original</h3>
                                <img src={originalImageUrl} alt="Original" className="w-full h-auto rounded-lg shadow-lg" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-300 mb-3 text-center">Edited</h3>
                                <img src={editedImageUrl} alt="Edited" className="w-full h-auto rounded-lg shadow-lg border-2 border-indigo-500" />
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <a 
                                href={editedImageUrl} 
                                download="edited-image.png"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
                            >
                                <DownloadIcon />
                                Download Edited Image
                            </a>
                             <button
                                onClick={onReset}
                                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-gray-500 transition-colors"
                            >
                                <ResetIcon />
                                Start Over
                            </button>
                        </div>
                    </div>
                );
            case AppStatus.ERROR:
                return (
                    <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg">
                        <h3 className="text-xl font-semibold text-red-400">An Error Occurred</h3>
                        <p className="mt-2 text-red-300">{error}</p>
                    </div>
                );
            case AppStatus.IDLE:
            default:
                return (
                     <div className="text-center text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-300">Image Output</h3>
                        <p className="mt-1 text-sm">Your edited image will appear here.</p>
                    </div>
                );
        }
    };

    return (
        <div className="w-full bg-gray-800/50 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
            {renderContent()}
        </div>
    );
};
