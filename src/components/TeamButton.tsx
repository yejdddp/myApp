import { Link } from 'react-router-dom';
import type { Team } from '../types/ticket';

// [조건-TypeScript] Team 타입을 적용한 TypeScript 컴포넌트입니다.
// [조건-컴포넌트] 구단 선택 버튼 컴포넌트입니다.
const TeamButton = ({ team }: { team: Team }) => {
  return (
    <Link to={`/teams/${team.id}/games`} className="team-button" style={{ borderColor: team.color }}>
      <span className="team-dot" style={{ background: team.color }} />
      <strong>{team.name}</strong>
      <small>{team.stadium}</small>
    </Link>
  );
};

export default TeamButton;
