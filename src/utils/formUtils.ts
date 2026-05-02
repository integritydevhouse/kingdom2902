import { TeamMember, TournamentTeam } from '../types';

export const validateMember = (member: TeamMember): boolean => {
  return (
    !!member.governorName.trim() && 
    !!member.power.trim() && 
    !!member.discordTag.trim()
  );
};

export const validateTeam = (team: TournamentTeam): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!team.teamName.trim()) {
    errors.push('Team name is required');
  }
  
  if (!validateMember(team.player1)) {
    errors.push('Player 1 information is incomplete');
  }
  
  if (!validateMember(team.player2)) {
    errors.push('Player 2 information is incomplete');
  }
  
  if (!validateMember(team.player3)) {
    errors.push('Player 3 information is incomplete');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};