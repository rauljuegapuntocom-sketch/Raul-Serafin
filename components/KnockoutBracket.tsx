
import React from 'react';
import type { Match, KnockoutStage } from '../types';
import { MatchCard } from './MatchCard';

interface KnockoutBracketProps {
    rounds: {
        [key in KnockoutStage]?: Match[];
    };
}

const roundTitles: Record<KnockoutStage, string> = {
    roundOf16: 'Round of 16',
    quarterFinals: 'Quarter-Finals',
    semiFinals: 'Semi-Finals',
    final: 'Final'
};

const roundOrder: KnockoutStage[] = ['roundOf16', 'quarterFinals', 'semiFinals', 'final'];

export const KnockoutBracket: React.FC<KnockoutBracketProps> = ({ rounds }) => {
    return (
        <div className="flex flex-col md:flex-row justify-center space-y-8 md:space-y-0 md:space-x-4 lg:space-x-8 overflow-x-auto pb-8">
            {roundOrder.map(roundKey => rounds[roundKey] && (
                <div key={roundKey} className="flex flex-col items-center flex-shrink-0 w-full md:w-auto">
                    <h3 className="text-2xl font-bold mb-6 text-emerald-400">{roundTitles[roundKey]}</h3>
                    <div className="space-y-4">
                        {rounds[roundKey]?.map((match, index) => (
                           <div key={match.id || index}>
                                <MatchCard match={match} />
                           </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
