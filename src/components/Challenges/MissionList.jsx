import React, { useMemo } from 'react';
import { useCarbon } from '../../hooks/useCarbon';
import DailyMissions from './DailyMissions';
import RegionalScoreboard from './RegionalScoreboard';
import AchievementsRoom from './AchievementsRoom';

// Local leaderboard template values
const MOCK_LEADERBOARD = [
  { name: 'David Attenborough', score: 980, isUser: false },
  { name: 'Greta Thunberg', score: 850, isUser: false },
  { name: 'Jane Goodall', score: 720, isUser: false },
  { name: 'Eco Explorer', score: 150, isUser: true },
  { name: 'John Doe', score: 95, isUser: false }
];

/**
 * MissionList coordinates the Challenges panel containing missions, scoreboard, and badges.
 * Composes DailyMissions, RegionalScoreboard, and AchievementsRoom.
 *
 * @returns {React.ReactElement} Challenges page tab layout.
 * @carbon-relevance Drives behavioral reduction changes via social comparisons and rewards challenges.
 */
export function MissionList() {
  const { challenges, claimChallenge, points, badges, profile } = useCarbon();

  // Dynamically compute leaderboard placing user points and custom name
  const leaderboard = useMemo(() => {
    const list = MOCK_LEADERBOARD.map(p => {
      if (p.isUser) {
        return { ...p, name: `${profile.name} (You)`, score: points };
      }
      return p;
    });
    // Sort descending by score
    return list.sort((a, b) => b.score - a.score);
  }, [points, profile.name]);

  return (
    <div 
      className="dashboard-grid"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}
    >
      {/* Active Daily Climate Missions */}
      <DailyMissions 
        challenges={challenges} 
        onClaimChallenge={claimChallenge} 
      />

      {/* Leaderboard & Badges */}
      <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Score Leaderboard */}
        <RegionalScoreboard leaderboard={leaderboard} />

        {/* Badge Room */}
        <AchievementsRoom badges={badges} />
      </div>
    </div>
  );
}

export default MissionList;
