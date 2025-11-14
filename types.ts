
export interface Team {
    id: string;
    name: string;
    flag: string;
    strength: number;
    // Fix: Add optional qualifier property to support knockout stage logic.
    qualifier?: string;
}

export interface Match {
    id: string;
    teamA: Team | null;
    teamB: Team | null;
    scoreA?: number;
    scoreB?: number;
    winner?: Team | null;
    isDecided: boolean;
}

export interface GroupTableRow {
    teamId: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;

    goalsFor: number;
    goalsAgainst: number;
    goalDifference: number;
    points: number;
}

export interface Group {
    name: string;
    teams: string[]; // team ids
    matches: Match[];
    table: GroupTableRow[];
}

export type KnockoutStage = 'roundOf16' | 'quarterFinals' | 'semiFinals' | 'final';

export interface Tournament {
    name: string;
    teams: Team[];
    groups?: Group[];
    knockoutRounds: {
        [key in KnockoutStage]?: Match[];
    };
}

export type Stage = 'groups' | KnockoutStage | 'finished';
