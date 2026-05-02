export interface TeamMember {
  governorName: string;
  power: string;
  discordTag: string;
}

export interface TournamentTeam {
  teamName: string;
  player1: TeamMember;
  player2: TeamMember;
  player3: TeamMember;
  backupPlayer?: string;
}

export interface KingdomStats {
  kingdomNumber: number;
  allianceName: string;
  kingdomPower: number;
  killPoints: number;
  achievements: string;
  description: string;
  lastUpdated: string;
}