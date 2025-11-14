
import type { Tournament, Team, Group } from '../types';

// Helper to generate group matches
const createGroupMatches = (teams: Team[]): any[] => {
    const matches = [];
    for (let i = 0; i < teams.length; i++) {
        for (let j = i + 1; j < teams.length; j++) {
            matches.push({
                id: `match-${teams[i].id}-${teams[j].id}`,
                teamA: teams[i],
                teamB: teams[j],
                isDecided: false
            });
        }
    }
    return matches;
};

// Helper to create initial group table
const createGroupTable = (teamIds: string[]) => teamIds.map(teamId => ({
    teamId, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0,
}));


const teams2022: Team[] = [
    { id: 'QAT', name: 'Qatar', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 5"><path fill="#8d1b3d" d="M0 0h9v5H0z"/><path fill="#fff" d="M0 0v5h2L.5 4.5 2 4l-.5-1L2 2.5.5 2 2 1.5.5 1 2 .5.5 0z"/></svg>', strength: 50 },
    { id: 'ECU', name: 'Ecuador', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#ffdd00" d="M0 0h3v1H0z"/><path fill="#0051a3" d="M0 1h3v.5H0z"/><path fill="#ce1126" d="M0 1.5h3v.5H0z"/></svg>', strength: 65 },
    { id: 'SEN', name: 'Senegal', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#00853f" d="M0 0h1v2H0z"/><path fill="#fdef42" d="M1 0h1v2H1z"/><path fill="#e31b23" d="M2 0h1v2H2z"/><path fill="#00853f" d="m1.5.8-.1.3h.2l-.1-.3z" transform="matrix(.4 0 0 .4 .9 .4)"/></svg>', strength: 78 },
    { id: 'NED', name: 'Netherlands', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#ae1c28" d="M0 0h3v.667H0z"/><path fill="#fff" d="M0 .667h3v.667H0z"/><path fill="#21468b" d="M0 1.333h3v.667H0z"/></svg>', strength: 88 },
    { id: 'ENG', name: 'England', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 3"><path fill="#fff" d="M0 0h5v3H0z"/><path stroke="#ce1124" stroke-width=".6" d="M2.5 0v3M0 1.5h5"/></svg>', strength: 92 },
    { id: 'IRN', name: 'Iran', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 571.43"><path fill="#239f40" d="M0 0h1000v190.48H0z"/><path fill="#fff" d="M0 190.48h1000v190.48H0z"/><path fill="#da0000" d="M0 380.95h1000v190.48H0z"/><g fill="#da0000" transform="matrix(11.905 0 0 11.905 500 285.71)"><g id="c"><path id="b" d="m0-8.4 2.5 5.5-6.5-3.5 8 1-4-6z"/><use href="#b" transform="scale(-1 1)"/></g><use href="#c" transform="rotate(72)"/><use href="#c" transform="rotate(144)"/><use href="#c" transform="rotate(216)"/><use href="#c" transform="rotate(288)"/></g></svg>', strength: 68 },
    { id: 'USA', name: 'USA', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 10"><path fill="#b22234" d="M0 0h19v1H0zm0 2h19v1H0zm0 4h19v1H0zm0 6h19v1H0zm0 8h19v1H0z"/><path fill="#fff" d="M0 1h19v1H0zm0 4h19v1H0zm0 6h19v1H0zm0 8h19v1H0z"/><path fill="#3c3b6e" d="M0 0h9.5v5H0z"/><g fill="#fff" id="s"><g id="f"><path id="t" d="M4.75 2.5L4.56.8l-.19 1.7-.19-1.7-.19 1.7L3.81.8l-.19 1.7L3.43.8l-.19 1.7-.19-1.7L2.87.8z" transform="translate(0 .125)"/><use href="#t" transform="rotate(72 4.75 2.5)"/><use href="#t" transform="rotate(144 4.75 2.5)"/><use href="#t" transform="rotate(216 4.75 2.5)"/><use href="#t" transform="rotate(288 4.75 2.5)"/></g><use href="#f" x="1"/><use href="#f" x="2"/><use href="#f" x="3"/><use href="#f" x="4"/><use href="#f" x="5"/><g id="r"><use href="#f" x=".5" y=".375"/><use href="#r" x="1"/><use href="#r" x="2"/><use href="#r" x="3"/><use href="#r" x="4"/></g><use href="#r" y=".75"/><use href="#r" y="1.5"/><use href="#r" y="2.25"/></g></svg>', strength: 80 },
    { id: 'WAL', name: 'Wales', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><path fill="#fff" d="M0 0h600v180H0z"/><path fill="#00b140" d="M0 180h600v180H0z"/><path fill="#d42e12" d="m195.1 103.1 27.5 17.1-15.6 30.7 20.3-6.8 17.5 29-3.9-32.2 27.1 15.9-28.5-12.7 10.9-30.8-21.8 24.3-17.5-29 3.9 32.2-27-15.9 28.5 12.7-10.8 30.8 21.9-24.3zm21.3 84.2-22.3-13.8 17.1 21.6-1.5 24.5 1.5-24.5-1.5 24.5 1.5-24.5 12.3 8.3-26-8.3 12.2 8.3 12.3-8.3-18.6-21.4 13.8 24.2L241 154l-10.8 34.8-13.6-21.5zm196.2 22.3-11.2-31.5-11.2 31.5h22.4zM241 154l-4.7 15.1h9.4L241 154z"/></svg>', strength: 70 },
    { id: 'ARG', name: 'Argentina', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 5"><path fill="#75aadb" d="M0 0h9v5H0z"/><path fill="#fff" d="M0 1.667h9v1.667H0z"/><path fill="#f9d616" d="M4.5 2.083a.417.417 0 1 0 0 .833.417.417 0 0 0 0-.833z"/><g fill="#f9d616"><path d="m4.5 1.912-.1.324.2.004z" transform="matrix(.417 0 0 .417 2.625 .833)"/><path d="m4.5 1.912-.1.324.2.004z" transform="matrix(.383 .167 -.167 .383 2.81 1.01)"/><path d="m4.5 1.912-.1.324.2.004z" transform="matrix(.292 .292 -.292 .292 3.123 1.25)"/><path d="m4.5 1.912-.1.324.2.004z" transform="matrix(.167 .383 -.383 .167 3.51 1.5)"/><path d="m4.5 1.912-.1.324.2.004z" transform="matrix(0 .417 -.417 0 3.917 1.75)"/></g></svg>', strength: 95 },
    { id: 'KSA', name: 'Saudi Arabia', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#006c35" d="M0 0h3v2H0z"/><text font-family="Arial" font-size="0.3" fill="#fff" x="1.5" y="1" text-anchor="middle" dominant-baseline="middle">لَا إِلٰهَ إِلَّا الله، مُحَمَّدٌ رَسُولُ الله</text><path fill="#fff" d="M.5 1.5h2l-.1-.2H.6z" transform="translate(0 .1)"/></svg>', strength: 60 },
    { id: 'MEX', name: 'Mexico', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 4"><path fill="#006847" d="M0 0h2.333v4H0z"/><path fill="#fff" d="M2.333 0h2.333v4H2.333z"/><path fill="#ce1126" d="M4.667 0h2.333v4H4.667z"/></svg>', strength: 79 },
    { id: 'POL', name: 'Poland', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 5"><path fill="#fff" d="M0 0h8v2.5H0z"/><path fill="#dc143c" d="M0 2.5h8v2.5H0z"/></svg>', strength: 75 },
    { id: 'FRA', name: 'France', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#002395" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ed2939" d="M2 0h1v2H2z"/></svg>', strength: 96 },
    { id: 'AUS', name: 'Australia', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 6"><path fill="#00008b" d="M0 0h12v6H0z"/><path fill="#fff" d="M0 0h6v3H0z" clip-path="url(#a)"/><path d="m0 0 6 3M0 3 6 0" stroke="#fff" stroke-width=".6"/><path d="m0 0 6 3M0 3 6 0" clip-path="url(#a)" stroke="#cc1428" stroke-width=".4"/><path fill="#fff" d="M3 1.5a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2zm6.5 2.1a.4.4 0 1 0 0 .8.4.4 0 0 0 0-.8zM8.3 1a.3.3 0 1 0 0 .6.3.3 0 0 0 0-.6zm1.2-1a.2.2 0 1 0 0 .4.2.2 0 0 0 0-.4zm-5.8 4a.2.2 0 1 0 0 .4.2.2 0 0 0 0-.4zm3.3-2.6a.25.25 0 1 0 0 .5.25.25 0 0 0 0-.5z"/><clipPath id="a"><path d="M0 0v1.5h1.5zm1.5 0h1.5v1.5zm1.5 0h1.5v1.5zM0 1.5v1.5h1.5zm3 0h1.5v1.5zM4.5 0v3h1.5V1.5H3V0z"/></clipPath></svg>', strength: 73 },
    { id: 'DEN', name: 'Denmark', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 37 28"><path fill="#c60c30" d="M0 0h37v28H0z"/><path fill="#fff" d="M12 0h4v28h-4zM0 12h37v4H0z"/></svg>', strength: 82 },
    { id: 'TUN', name: 'Tunisia', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 4"><path fill="#e70013" d="M0 0h6v4H0z"/><path fill="#fff" d="M3 2a1 1 0 1 0 0 .001z"/><path fill="#e70013" d="M3 2a.8.8 0 1 0 0 .001zm.07-.49.09.28h.3l-.24.17.09.28-.24-.17-.24.17.09-.28-.24-.17h.3z"/></svg>', strength: 67 },
    { id: 'ESP', name: 'Spain', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#c60b1e" d="M0 0h3v.5H0z"/><path fill="#ffc400" d="M0 .5h3v1H0z"/><path fill="#c60b1e" d="M0 1.5h3v.5H0z"/></svg>', strength: 91 },
    { id: 'CRC', name: 'Costa Rica', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 3"><path fill="#002b7f" d="M0 0h5v3H0z"/><path fill="#fff" d="M0 .5h5v2H0z"/><path fill="#ce1126" d="M0 1h5v1H0z"/></svg>', strength: 66 },
    { id: 'GER', name: 'Germany', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 3"><path d="M0 0h5v1H0z"/><path fill="#dd0000" d="M0 1h5v1H0z"/><path fill="#ffce00" d="M0 2h5v1H0z"/></svg>', strength: 89 },
    { id: 'JPN', name: 'Japan', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#fff" d="M0 0h3v2H0z"/><circle cx="1.5" cy="1" r=".6" fill="#bc002d"/></svg>', strength: 77 },
    { id: 'BEL', name: 'Belgium', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 13"><path d="M0 0h5v13H0z"/><path fill="#fae042" d="M5 0h5v13H5z"/><path fill="#ed2939" d="M10 0h5v13h-5z"/></svg>', strength: 87 },
    { id: 'CAN', name: 'Canada', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 1"><path fill="#ff0000" d="M0 0h.5v1H0zM1.5 0H2v1h-.5z"/><path fill="#fff" d="M.5 0h1v1h-1z"/><path fill="#ff0000" d="m1 .55- .22-.24.24.03.03-.24-.1.22-.1-.22.03.24.24-.03L1 .55z" transform="scale(.6) translate(-.65 .2)"/></svg>', strength: 72 },
    { id: 'MAR', name: 'Morocco', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#c1272d" d="M0 0h3v2H0z"/><path fill="none" stroke="#006233" stroke-width=".12" d="m1.5.7-.3.9h.6l-.3-.9z"/></svg>', strength: 83 },
    { id: 'CRO', name: 'Croatia', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 5"><path fill="#ff0000" d="M0 0h10v2H0z"/><path fill="#fff" d="M0 2h10v1H0z"/><path fill="#0000ff" d="M0 3h10v2H0z"/><g transform="translate(5 2.5) scale(.4)"><path fill="#ff0000" d="m0-2 1 .5v1l-1 .5z"/><path fill="#fff" d="M-1-1.5h2v3h-2z" stroke="#0000ff" stroke-width=".5"/><path d="M0 1.5-1 .5v-1l1-1z" fill="#0000ff"/></g></svg>', strength: 86 },
    { id: 'BRA', name: 'Brazil', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 7"><path fill="#009c3b" d="M0 0h10v7H0z"/><path fill="#ffdf00" d="M5 1 1 3.5 5 6l4-2.5z"/><circle cx="5" cy="3.5" r="1.75" fill="#002776"/><path fill="#fff" d="M2.8 3.5a2.2 2.2 0 0 0 4.4 0z" transform="rotate(-20 5 3.5)"/></svg>', strength: 98 },
    { id: 'SRB', name: 'Serbia', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#c6363c" d="M0 0h3v.667H0z"/><path fill="#0c4076" d="M0 .667h3v.667H0z"/><path fill="#fff" d="M0 1.333h3v.667H0z"/></svg>', strength: 76 },
    { id: 'SUI', name: 'Switzerland', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path fill="#d52b1e" d="M0 0h1v1H0z"/><path fill="#fff" d="M.2.4h.6v.2H.2zm.2-.2h.2v.6H.4z"/></svg>', strength: 81 },
    { id: 'CMR', name: 'Cameroon', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#007a5e" d="M0 0h1v2H0z"/><path fill="#ce1126" d="M1 0h1v2H1z"/><path fill="#fcd116" d="M2 0h1v2H2z"/><path fill="#fcd116" d="m1.5.8-.1.3h.2l-.1-.3z" transform="matrix(.4 0 0 .4 .9 .4)"/></svg>', strength: 74 },
    { id: 'POR', name: 'Portugal', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#006233" d="M0 0h1.2v2H0z"/><path fill="#d22730" d="M1.2 0H3v2H1.2z"/><circle cx="1.2" cy="1" r=".35" fill="#ffc72c"/><circle cx="1.2" cy="1" r=".3" fill="none" stroke="#d22730" stroke-width=".08"/><path fill="#fff" d="M1.2.8h.01a.2.2 0 0 1 0 .4H1.2z" stroke="#002d73" stroke-width=".05"/></svg>', strength: 93 },
    { id: 'GHA', name: 'Ghana', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#ce1126" d="M0 0h3v.667H0z"/><path fill="#fcd116" d="M0 .667h3v.667H0z"/><path fill="#006b3f" d="M0 1.333h3v.667H0z"/><path d="m1.5.8-.1.3h.2l-.1-.3z" transform="matrix(.4 0 0 .4 .9 .4)"/></svg>', strength: 69 },
    { id: 'URU', name: 'Uruguay', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 10"><path fill="#fff" d="M0 0h15v1H0zm0 2h15v1H0zm0 4h15v1H0zm0 6h15v1H0z"/><path fill="#0038a8" d="M0 1h15v1H0zm0 4h15v1H0zm0 6h15v1H0zm0 8h15v1H0z"/><path fill="#fff" d="M0 0h5v5H0z"/><g fill="#fcd116"><circle cx="2.5" cy="2.5" r="1"/><path d="M2.5 1.1V0M2.5 3.9v1.1M3.9 2.5h1.1M1.1 2.5H0m2.9 2.1.8.8m-2.2-2.2-.8-.8m0 2.2.8-.8m-2.2 0L.7 1.4"/></g></svg>', strength: 85 },
    { id: 'KOR', name: 'South Korea', flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#fff" d="M0 0h3v2H0z"/><circle cx="1.5" cy="1" r=".5" fill="#cd2e3a"/><path d="M1.5 1a.5.5 0 0 0 0-1z" fill="#0047a0"/><path fill="none" stroke="#000" stroke-width=".1" d="M.5.5h.3M.5.7h.3M.5.9h.3M2.2.5h.3M2.2.7h.3M2.2.9h.3M.5 1.1h.3v.1H.5zm0 .2h.3v.1H.5zM2.2 1.1h.3v.1h-.3zm0 .2h.3v.1h-.3z"/></svg>', strength: 79 },
];

const groups2022: Group[] = [
    { name: "Group A", teams: ['QAT', 'ECU', 'SEN', 'NED'], matches: [], table: createGroupTable(['QAT', 'ECU', 'SEN', 'NED']) },
    { name: "Group B", teams: ['ENG', 'IRN', 'USA', 'WAL'], matches: [], table: createGroupTable(['ENG', 'IRN', 'USA', 'WAL']) },
    { name: "Group C", teams: ['ARG', 'KSA', 'MEX', 'POL'], matches: [], table: createGroupTable(['ARG', 'KSA', 'MEX', 'POL']) },
    { name: "Group D", teams: ['FRA', 'AUS', 'DEN', 'TUN'], matches: [], table: createGroupTable(['FRA', 'AUS', 'DEN', 'TUN']) },
    { name: "Group E", teams: ['ESP', 'CRC', 'GER', 'JPN'], matches: [], table: createGroupTable(['ESP', 'CRC', 'GER', 'JPN']) },
    { name: "Group F", teams: ['BEL', 'CAN', 'MAR', 'CRO'], matches: [], table: createGroupTable(['BEL', 'CAN', 'MAR', 'CRO']) },
    { name: "Group G", teams: ['BRA', 'SRB', 'SUI', 'CMR'], matches: [], table: createGroupTable(['BRA', 'SRB', 'SUI', 'CMR']) },
    { name: "Group H", teams: ['POR', 'GHA', 'URU', 'KOR'], matches: [], table: createGroupTable(['POR', 'GHA', 'URU', 'KOR']) },
];

groups2022.forEach(group => {
    const groupTeams = group.teams.map(teamId => teams2022.find(t => t.id === teamId)!);
    group.matches = createGroupMatches(groupTeams);
});


const worldCup2022: Tournament = {
    name: "World Cup 2022",
    teams: teams2022,
    groups: groups2022,
    knockoutRounds: {},
};

export const TOURNAMENTS = {
    'world-cup-2022': worldCup2022
};

export type TournamentId = keyof typeof TOURNAMENTS;
