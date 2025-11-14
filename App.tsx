
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { getAITeamStrengths } from './services/geminiService';
import { 
    simulateGroupStage, 
    generateKnockoutRound, 
    simulateKnockoutRound 
} from './services/simulationService';
import type { Tournament, Team, Group, Match, Stage } from './types';
import { TournamentId, TOURNAMENTS } from './data/tournaments';
import { GroupStageDisplay } from './components/GroupStage';
import { KnockoutBracket } from './components/KnockoutBracket';
import { WinnerModal } from './components/WinnerModal';
import { FootballIcon, TrophyIcon, WandIcon, ResetIcon, PlayIcon, LoadingIcon, OtherSportsIcon } from './components/Icons';

const App: React.FC = () => {
    const [selectedTournamentId, setSelectedTournamentId] = useState<TournamentId>('world-cup-2022');
    const [tournament, setTournament] = useState<Tournament | null>(null);
    const [currentStage, setCurrentStage] = useState<Stage>('groups');
    const [isLoading, setIsLoading] = useState(false);
    const [winner, setWinner] = useState<Team | null>(null);

    const initializeTournament = useCallback(() => {
        const initialData = JSON.parse(JSON.stringify(TOURNAMENTS[selectedTournamentId]));
        setTournament(initialData);
        setCurrentStage('groups');
        setWinner(null);
    }, [selectedTournamentId]);

    useEffect(() => {
        initializeTournament();
    }, [initializeTournament]);

    const handleTeamStrengthChange = (teamId: string, newStrength: number) => {
        setTournament(prev => {
            if (!prev) return null;
            const updatedTeams = prev.teams.map(t => t.id === teamId ? { ...t, strength: newStrength } : t);
            return { ...prev, teams: updatedTeams };
        });
    };

    const fetchAIPredictions = async () => {
        if (!tournament) return;
        setIsLoading(true);
        try {
            const updatedTeams = await getAITeamStrengths(tournament.teams);
            setTournament(prev => prev ? { ...prev, teams: updatedTeams } : null);
        } catch (error) {
            console.error("Failed to fetch AI predictions:", error);
            alert("Could not get AI predictions. Please check your API key and try again.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const allTeams = useMemo(() => tournament?.teams ?? [], [tournament]);

    const handleSimulation = () => {
        if (!tournament) return;
        setIsLoading(true);

        setTimeout(() => {
            if (currentStage === 'groups' && tournament.groups) {
                const { updatedGroups, qualifiers } = simulateGroupStage(tournament.groups, allTeams);
                const roundOf16 = generateKnockoutRound(qualifiers);
                setTournament(prev => prev ? { ...prev, groups: updatedGroups, knockoutRounds: { roundOf16 } } : null);
                setCurrentStage('roundOf16');
            } else if (currentStage === 'roundOf16' && tournament.knockoutRounds?.roundOf16) {
                const { updatedMatches, winners } = simulateKnockoutRound(tournament.knockoutRounds.roundOf16);
                const quarterFinals = generateKnockoutRound(winners);
                setTournament(prev => prev ? { ...prev, knockoutRounds: { ...prev.knockoutRounds, roundOf16: updatedMatches, quarterFinals } } : null);
                setCurrentStage('quarterFinals');
            } else if (currentStage === 'quarterFinals' && tournament.knockoutRounds?.quarterFinals) {
                const { updatedMatches, winners } = simulateKnockoutRound(tournament.knockoutRounds.quarterFinals);
                const semiFinals = generateKnockoutRound(winners);
                setTournament(prev => prev ? { ...prev, knockoutRounds: { ...prev.knockoutRounds, quarterFinals: updatedMatches, semiFinals } } : null);
                setCurrentStage('semiFinals');
            } else if (currentStage === 'semiFinals' && tournament.knockoutRounds?.semiFinals) {
                const { updatedMatches, winners } = simulateKnockoutRound(tournament.knockoutRounds.semiFinals);
                const final = generateKnockoutRound(winners);
                setTournament(prev => prev ? { ...prev, knockoutRounds: { ...prev.knockoutRounds, semiFinals: updatedMatches, final } } : null);
                setCurrentStage('final');
            } else if (currentStage === 'final' && tournament.knockoutRounds?.final) {
                const { updatedMatches, winners } = simulateKnockoutRound(tournament.knockoutRounds.final);
                setTournament(prev => prev ? { ...prev, knockoutRounds: { ...prev.knockoutRounds, final: updatedMatches } } : null);
                setWinner(winners[0]);
                setCurrentStage('finished');
            }
            setIsLoading(false);
        }, 500);
    };

    const getStageName = () => {
        const names: Record<Stage, string> = {
            'groups': 'Group Stage',
            'roundOf16': 'Round of 16',
            'quarterFinals': 'Quarter-Finals',
            'semiFinals': 'Semi-Finals',
            'final': 'Final',
            'finished': 'Winner'
        };
        return names[currentStage] || 'Simulate';
    };

    if (!tournament) return <div className="flex items-center justify-center min-h-screen"><LoadingIcon /></div>;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col lg:flex-row">
            {winner && <WinnerModal winner={winner} onClose={() => setWinner(null)} />}
            
            <aside className="w-full lg:w-80 bg-gray-900/80 backdrop-blur-sm border-b lg:border-b-0 lg:border-r border-gray-700 p-4 space-y-6 flex-shrink-0">
                <header className="flex items-center space-x-3">
                    <TrophyIcon className="h-8 w-8 text-yellow-400" />
                    <h1 className="text-2xl font-bold tracking-tight">AI Tournament Predictor</h1>
                </header>

                <div className="space-y-2">
                    <label htmlFor="tournament-select" className="text-sm font-medium text-gray-400">Select Tournament</label>
                    <div className="relative">
                        <FootballIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <select 
                            id="tournament-select"
                            value={selectedTournamentId}
                            onChange={(e) => setSelectedTournamentId(e.target.value as TournamentId)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                        >
                            {Object.entries(TOURNAMENTS).map(([id, t]) => (
                                <option key={id} value={id}>{t.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                     <p className="text-sm font-medium text-gray-400">Coming Soon</p>
                     <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-500 cursor-not-allowed">
                        <OtherSportsIcon className="h-5 w-5" />
                        <span>Other Sports</span>
                    </button>
                </div>

                <div className="border-t border-gray-700 pt-4 space-y-4">
                    <button 
                        onClick={fetchAIPredictions}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md font-semibold transition disabled:bg-indigo-400 disabled:cursor-wait"
                    >
                        {isLoading ? <LoadingIcon /> : <WandIcon className="h-5 w-5" />}
                        <span>Predict with AI</span>
                    </button>
                    <button 
                        onClick={handleSimulation}
                        disabled={isLoading || currentStage === 'finished'}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-md font-semibold transition disabled:bg-emerald-400 disabled:cursor-wait"
                    >
                         {isLoading ? <LoadingIcon /> : <PlayIcon className="h-5 w-5" />}
                        <span>Simulate {getStageName()}</span>
                    </button>
                    <button 
                        onClick={initializeTournament}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md font-semibold transition disabled:opacity-50"
                    >
                        <ResetIcon className="h-5 w-5" />
                        <span>Reset</span>
                    </button>
                </div>

                <div className="border-t border-gray-700 pt-4 space-y-3 overflow-y-auto max-h-96 pr-2">
                    <h3 className="font-semibold text-gray-300">Team Strength</h3>
                    {allTeams.sort((a,b) => a.name.localeCompare(b.name)).map(team => (
                        <div key={team.id} className="space-y-1">
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-medium flex items-center gap-2">
                                    <span dangerouslySetInnerHTML={{ __html: team.flag }} className="w-5 h-5" />
                                    {team.name}
                                </span>
                                <span className="font-bold text-emerald-400">{team.strength}</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={team.strength}
                                onChange={(e) => handleTeamStrengthChange(team.id, parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                            />
                        </div>
                    ))}
                </div>
            </aside>

            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
                <h2 className="text-3xl font-bold mb-6 text-center">{tournament.name}</h2>
                {currentStage === 'groups' && tournament.groups ? (
                    <GroupStageDisplay groups={tournament.groups} />
                ) : (
                    <KnockoutBracket rounds={tournament.knockoutRounds} />
                )}
            </main>
        </div>
    );
};

export default App;
