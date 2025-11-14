
import type { Team, Match, Group, GroupTableRow } from '../types';

// A simple Poisson distribution random number generator
const poissonRandom = (lambda: number): number => {
    let l = Math.exp(-lambda);
    let k = 0;
    let p = 1;
    do {
        k++;
        p *= Math.random();
    } while (p > l);
    return k - 1;
};

// Average goals in a match can be adjusted to change simulation dynamics
const AVERAGE_GOALS_PER_MATCH = 1.4;

export const simulateMatch = (teamA: Team, teamB: Team, isKnockout: boolean): { scoreA: number; scoreB: number; winner: Team | null } => {
    const lambdaA = (teamA.strength / 100) * AVERAGE_GOALS_PER_MATCH;
    const lambdaB = (teamB.strength / 100) * AVERAGE_GOALS_PER_MATCH;

    let scoreA = poissonRandom(lambdaA);
    let scoreB = poissonRandom(lambdaB);

    let winner: Team | null = null;
    
    if (scoreA > scoreB) {
        winner = teamA;
    } else if (scoreB > scoreA) {
        winner = teamB;
    }

    // Handle draws in knockout stages with a simple penalty shootout simulation
    if (isKnockout && scoreA === scoreB) {
        // To make it more exciting, simulate 5 penalties each first
        let penaltiesA = 0;
        let penaltiesB = 0;
        for(let i=0; i<5; i++) {
            if(Math.random() < teamA.strength / (teamA.strength + teamB.strength)) penaltiesA++;
            if(Math.random() < teamB.strength / (teamA.strength + teamB.strength)) penaltiesB++;
        }

        while(penaltiesA === penaltiesB) {
             if(Math.random() < 0.5) penaltiesA++; else penaltiesB++;
        }
        
        scoreA += penaltiesA;
        scoreB += penaltiesB;
        winner = penaltiesA > penaltiesB ? teamA : teamB;
    }

    return { scoreA, scoreB, winner };
};

const getTeamById = (id: string, allTeams: Team[]): Team => {
    const team = allTeams.find(t => t.id === id);
    if (!team) throw new Error(`Team with id ${id} not found`);
    return team;
}

export const simulateGroupStage = (groups: Group[], allTeams: Team[]) => {
    const updatedGroups = JSON.parse(JSON.stringify(groups)) as Group[];
    
    updatedGroups.forEach(group => {
        // Reset table
        group.table.forEach(row => {
            row.played = 0;
            row.won = 0;
            row.drawn = 0;
            row.lost = 0;
            row.goalsFor = 0;
            row.goalsAgainst = 0;
            row.goalDifference = 0;
            row.points = 0;
        });

        group.matches.forEach(match => {
             if (!match.teamA || !match.teamB) return;

             const teamA = getTeamById(match.teamA.id, allTeams);
             const teamB = getTeamById(match.teamB.id, allTeams);

             const result = simulateMatch(teamA, teamB, false);
             match.scoreA = result.scoreA;
             match.scoreB = result.scoreB;
             match.winner = result.winner;
             match.isDecided = true;
             
             // Update table for Team A
             const tableRowA = group.table.find(r => r.teamId === teamA.id)!;
             tableRowA.played++;
             tableRowA.goalsFor += result.scoreA;
             tableRowA.goalsAgainst += result.scoreB;
             tableRowA.goalDifference = tableRowA.goalsFor - tableRowA.goalsAgainst;

             // Update table for Team B
             const tableRowB = group.table.find(r => r.teamId === teamB.id)!;
             tableRowB.played++;
             tableRowB.goalsFor += result.scoreB;
             tableRowB.goalsAgainst += result.scoreA;
             tableRowB.goalDifference = tableRowB.goalsFor - tableRowB.goalsAgainst;

             if (result.winner?.id === teamA.id) {
                 tableRowA.won++;
                 tableRowA.points += 3;
                 tableRowB.lost++;
             } else if (result.winner?.id === teamB.id) {
                 tableRowB.won++;
                 tableRowB.points += 3;
                 tableRowA.lost++;
             } else {
                 tableRowA.drawn++;
                 tableRowB.drawn++;
                 tableRowA.points += 1;
                 tableRowB.points += 1;
             }
        });

        // Sort table
        group.table.sort((a, b) => {
            if (b.points !== a.points) return b.points - a.points;
            if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
            if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
            return Math.random() - 0.5; // Random tie-breaker
        });
    });

    // Determine qualifiers for knockout stage (e.g., top 2 from each group)
    const qualifiers: Team[] = [];
    const groupLetters = "ABCDEFGH";
    updatedGroups.forEach((group, index) => {
        const groupName = groupLetters[index];
        const winnerId = group.table[0].teamId;
        const runnerUpId = group.table[1].teamId;
        
        // Fix: Added qualifier property to teams to track their group stage result (e.g. "A1").
        // This fixes the "does not exist in type 'Team'" error because the Team type in types.ts has been updated to support this.
        qualifiers.push({ ...getTeamById(winnerId, allTeams), qualifier: `${groupName}1` });
        qualifiers.push({ ...getTeamById(runnerUpId, allTeams), qualifier: `${groupName}2` });
    });
    
    // Fix: Reorder qualifiers for standard knockout stage pairings (e.g., A1 vs B2).
    // The previous implementation incorrectly paired teams from the same group (A1 vs A2).
    if (qualifiers.length === 16) { // Specific to World Cup 2022 format
        const findTeam = (qualifier: string): Team | undefined => 
            qualifiers.find(q => q.qualifier === qualifier);

        const pairings = [
            'A1', 'B2', 'C1', 'D2', 'E1', 'F2', 'G1', 'H2',
            'B1', 'A2', 'D1', 'C2', 'F1', 'E2', 'H1', 'G2',
        ];

        const orderedQualifiers = pairings.map(p => findTeam(p)).filter((t): t is Team => !!t);
        
        if (orderedQualifiers.length === 16) {
            return { updatedGroups, qualifiers: orderedQualifiers };
        }
    }
    
    return { updatedGroups, qualifiers };
};

export const generateKnockoutRound = (teams: Team[]): Match[] => {
    const matches: Match[] = [];
    for (let i = 0; i < teams.length; i += 2) {
        matches.push({
            id: `match-${i / 2}-${Date.now()}`,
            teamA: teams[i],
            teamB: teams[i + 1],
            isDecided: false,
        });
    }
    return matches;
};


export const simulateKnockoutRound = (matches: Match[]) => {
    const updatedMatches: Match[] = [];
    const winners: Team[] = [];

    matches.forEach(match => {
        if (!match.teamA || !match.teamB) return;
        const result = simulateMatch(match.teamA, match.teamB, true);
        
        const updatedMatch = {
            ...match,
            scoreA: result.scoreA,
            scoreB: result.scoreB,
            winner: result.winner,
            isDecided: true
        };
        updatedMatches.push(updatedMatch);
        if (result.winner) {
            winners.push(result.winner);
        }
    });

    return { updatedMatches, winners };
};
