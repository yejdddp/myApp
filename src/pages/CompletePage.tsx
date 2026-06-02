import { Link } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';
import { games, teams } from '../data/teams';

const CompletePage = () => {
  const { reservation, resetReservation } = useReservation();
  const game = games.find((item) => item.id === reservation.gameId);
  const team = teams.find((item) => item.id === game?.teamId);

  return (
    <section className="complete-page">
      <div className="complete-card">
        <p className="eyebrow">Payment Complete</p>
        <h1>결제가 확정되었습니다.</h1>
        {game && team ? (
          <div className="complete-summary">
            <p><strong>경기</strong> {team.name} vs {game.opponent}</p>
            <p><strong>일시</strong> {game.date} {game.time}</p>
            <p><strong>좌석</strong> {reservation.seats.map((seat) => seat.id).join(', ')}</p>
            <p><strong>인원</strong> 어른 {reservation.adultCount}명 / 청소년 {reservation.teenCount}명</p>
            <p><strong>결제 수단</strong> {reservation.paymentMethod}</p>
            <p><strong>총 금액</strong> {reservation.totalPrice.toLocaleString()}원</p>
          </div>
        ) : (
          <p>예매 내역이 없습니다.</p>
        )}
        <Link to="/" className="primary-button link-button" onClick={resetReservation}>홈으로 이동</Link>
      </div>
    </section>
  );
};

export default CompletePage;
