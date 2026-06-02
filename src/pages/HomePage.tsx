import TeamButton from '../components/TeamButton';
import { teams } from '../data/teams';

const HomePage = () => {
  return (
    <section className="hero-page">
      <div className="hero-card">
        <p className="eyebrow">KBO Ticket Reservation</p>
        <h1>Ticket Platform</h1>
        <p className="hero-description">
          예매할 구단을 선택하면 해당 구단의 경기 날짜 목록으로 이동합니다.
        </p>
      </div>

      <div className="team-grid">
        {teams.map((team) => <TeamButton key={team.id} team={team} />)}
      </div>
    </section>
  );
};

export default HomePage;
