
import React from 'react';
import type { Group, Team } from '../types';
import { MatchCard } from './MatchCard';

interface GroupStageDisplayProps {
    groups: Group[];
}

const TeamRow: React.FC<{ row: any, rank: number }> = ({ row, rank }) => {
    const rankColor = rank === 1 ? 'bg-emerald-500' : rank === 2 ? 'bg-sky-500' : 'bg-gray-600';

    return (
        <tr className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
            <td className="p-2 text-center">
                <span className={`w-6 h-6 flex items-center justify-center text-xs font-bold ${rankColor} rounded-full text-white`}>{rank}</span>
            </td>
            <td className="p-2 font-medium flex items-center gap-2">
                <span dangerouslySetInnerHTML={{ __html: row.team.flag }} className="w-5 h-5 flex-shrink-0" />
                {row.team.name}
            </td>
            <td className="p-2 text-center">{row.played}</td>
            <td className="p-2 text-center text-green-400">{row.won}</td>
            <td className="p-2 text-center text-yellow-400">{row.drawn}</td>
            <td className="p-2 text-center text-red-400">{row.lost}</td>
            <td className="p-2 text-center">{row.goalsFor}</td>
            <td className="p-2 text-center">{row.goalsAgainst}</td>
            <td className="p-2 text-center font-semibold">{row.goalDifference}</td>
            <td className="p-2 text-center font-bold text-lg">{row.points}</td>
        </tr>
    );
};

export const GroupStageDisplay: React.FC<GroupStageDisplayProps> = ({ groups }) => {
    
    // In a real app you would get allTeams from props or context
    // For now, we extract it from the groups, which is inefficient but works for this structure
    const allTeams = React.useMemo(() => {
        const teamsMap = new Map<string, Team>();
        groups.forEach(g => {
            g.matches.forEach(m => {
                if(m.teamA) teamsMap.set(m.teamA.id, m.teamA);
                if(m.teamB) teamsMap.set(m.teamB.id, m.teamB);
            })
        });
        return Array.from(teamsMap.values());
    }, [groups]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {groups.map((group) => {
                const enrichedTable = group.table.map(row => ({
                    ...row,
                    team: allTeams.find(t => t.id === row.teamId)!
                })).filter(r => r.team);

                return (
                    <div key={group.name} className="bg-gray-800/50 rounded-lg p-4 shadow-lg">
                        <h3 className="text-xl font-bold mb-3 text-emerald-400">{group.name}</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-600 text-gray-400">
                                        <th className="p-2 text-center">#</th>
                                        <th className="p-2 text-left">Team</th>
                                        <th className="p-2 text-center" title="Played">Pl</th>
                                        <th className="p-2 text-center" title="Won">W</th>
                                        <th className="p-2 text-center" title="Drawn">D</th>
                                        <th className="p-2 text-center" title="Lost">L</th>
                                        <th className="p-2 text-center" title="Goals For">GF</th>
                                        <th className="p-2 text-center" title="Goals Against">GA</th>
                                        <th className="p-2 text-center" title="Goal Difference">GD</th>
                                        <th className="p-2 text-center" title="Points">Pts</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {enrichedTable.map((row, index) => (
                                        <TeamRow key={row.teamId} row={row} rank={index + 1} />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                         <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2">
                             {group.matches.map(match => (
                                 <MatchCard key={match.id} match={match} compact={true} />
                             ))}
                         </div>
                    </div>
                );
            })}
        </div>
    );
};
