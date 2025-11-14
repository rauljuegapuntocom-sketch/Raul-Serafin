
import React from 'react';
import type { Match } from '../types';
import { TrophyIcon } from './Icons';

interface MatchCardProps {
    match: Match;
    compact?: boolean;
}

const TeamDisplay: React.FC<{ team: any, score: number | undefined, isWinner: boolean, compact?: boolean }> = ({ team, score, isWinner, compact }) => {
    const opacity = isWinner ? 'opacity-100' : 'opacity-60';
    if (!team) return <div className={`flex items-center justify-between p-2 rounded-md bg-gray-700/50 ${opacity}`}><span>TBD</span></div>;
    
    return (
        <div className={`flex items-center justify-between p-2 rounded-md ${isWinner ? 'bg-emerald-500/20' : 'bg-gray-700/50'} ${opacity}`}>
            <div className="flex items-center gap-2">
                <span dangerouslySetInnerHTML={{ __html: team.flag }} className="w-5 h-5" />
                <span className={`font-semibold ${compact ? 'text-xs' : ''}`}>{team.name}</span>
            </div>
            {score !== undefined && <span className={`font-bold ${compact ? 'text-lg' : 'text-xl'}`}>{score}</span>}
        </div>
    );
};


export const MatchCard: React.FC<MatchCardProps> = ({ match, compact = false }) => {
    const { teamA, teamB, scoreA, scoreB, winner, isDecided } = match;

    const isWinnerA = isDecided && winner?.id === teamA?.id;
    const isWinnerB = isDecided && winner?.id === teamB?.id;
    const isDraw = isDecided && !winner;
    
    const wrapperClass = compact 
        ? "bg-gray-900/50 rounded-lg p-2 space-y-1" 
        : "w-64 bg-gray-800/50 rounded-lg p-3 shadow-lg space-y-2";

    return (
        <div className={wrapperClass}>
            <TeamDisplay team={teamA} score={scoreA} isWinner={isDraw || isWinnerA} compact={compact} />
            <TeamDisplay team={teamB} score={scoreB} isWinner={isDraw || isWinnerB} compact={compact} />

            {isDecided && !compact && winner && (
                <div className="pt-2 text-xs text-center text-emerald-400 flex items-center justify-center gap-1 font-semibold">
                    <TrophyIcon className="w-4 h-4" />
                    <span>{winner.name} advances</span>
                </div>
            )}
        </div>
    );
};
