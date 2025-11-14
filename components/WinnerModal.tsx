
import React from 'react';
import type { Team } from '../types';
import { TrophyIcon } from './Icons';

interface WinnerModalProps {
    winner: Team;
    onClose: () => void;
}

export const WinnerModal: React.FC<WinnerModalProps> = ({ winner, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity"
            onClick={onClose}
        >
            <div 
                className="bg-gray-800 rounded-2xl shadow-2xl p-8 text-center border-2 border-yellow-400 transform scale-95 hover:scale-100 transition-transform duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-center mb-4">
                    <TrophyIcon className="w-24 h-24 text-yellow-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-300 mb-2">Tournament Champion!</h2>
                <div className="flex items-center justify-center gap-4 my-6">
                    <span dangerouslySetInnerHTML={{ __html: winner.flag }} className="w-16 h-16 shadow-lg rounded-full" />
                    <p className="text-4xl font-extrabold text-white tracking-tight">{winner.name}</p>
                </div>
                <button 
                    onClick={onClose}
                    className="mt-6 px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
    );
};
