import { Link, useParams } from 'react-router-dom';
import { games, teams } from '../data/teams';

const GameListPage = () => {
  const { teamId } = useParams();
  const team = teams.find((item) => item.id === teamId);
  const teamGames = games.filter((game) => game.teamId === teamId);

  if (!team) {
    return <div className="panel"><h2>구단 정보를 찾을 수 없습니다.</h2></div>;
  }

  return (
    <section>
      <div className="page-title">
        <p className="eyebrow">Game Schedule</p>
        <h1>{team.name} 경기 날짜 목록</h1>
        <p>{team.stadium}</p>
      </div>

      <div className="game-list">
        {teamGames.map((game) => (
          <Link to={`/reserve/${game.id}`} className="game-card" key={game.id}>
            <div>
              <strong>{team.name} vs {game.opponent}</strong>
              <p>{game.stadium}</p>
            </div>
            <div className="game-date">
              <span>{game.date}</span>
              <b>{game.time}</b>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default GameListPage;
