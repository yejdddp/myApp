import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PaymentModal from '../components/PaymentModal';
import SeatMap from '../components/SeatMap';
import TicketCounter from '../components/TicketCounter';
import { useReservation } from '../context/ReservationContext';
import { games, teams } from '../data/teams';

const ReservePage = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { reservation, setGame, toggleSeat, setPeopleCount, setPaymentMethod } = useReservation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // [조건-Hook] useMemo: 경기 정보를 gameId 기준으로 계산합니다.
  const game = useMemo(() => games.find((item) => item.id === gameId), [gameId]);
  const team = teams.find((item) => item.id === game?.teamId);

  // [조건-Hook] useEffect: 예매 페이지 진입 시 현재 경기 ID를 전역 상태에 저장합니다.
  useEffect(() => {
    if (gameId && reservation.gameId !== gameId) {
      setGame(gameId);
    }
  }, [gameId, reservation.gameId, setGame]);

  if (!game || !team) {
    return <div className="panel"><h2>경기 정보를 찾을 수 없습니다.</h2></div>;
  }

  const selectedSeatCount = reservation.seats.length;
  const peopleCount = reservation.adultCount + reservation.teenCount;
  const canOpenPayment = selectedSeatCount > 0 && selectedSeatCount === peopleCount;

  const handlePaymentConfirm = (method: string) => {
    setPaymentMethod(method);
    setIsModalOpen(false);
    navigate('/complete');
  };

  return (
    <section>
      <div className="reservation-header">
        <div>
          <p className="eyebrow">Reservation</p>
          <h1>{team.name} vs {game.opponent}</h1>
          <p>{game.stadium} | {game.date} {game.time}</p>
        </div>
        <div className="selected-summary">
          선택 좌석 <strong>{selectedSeatCount}</strong>석
        </div>
      </div>

      <div className="reservation-grid">
        <SeatMap selectedSeats={reservation.seats} onToggle={toggleSeat} />
        <aside className="side-stack">
          <TicketCounter
            selectedSeatCount={selectedSeatCount}
            adultCount={reservation.adultCount}
            teenCount={reservation.teenCount}
            onChange={setPeopleCount}
          />

          <section className="panel">
            <h3>예매 정보</h3>
            <div className="summary-line"><span>선택 좌석</span><b>{reservation.seats.map((seat) => seat.id).join(', ') || '-'}</b></div>
            <div className="summary-line"><span>어른</span><b>{reservation.adultCount}명</b></div>
            <div className="summary-line"><span>청소년</span><b>{reservation.teenCount}명</b></div>
            <div className="total-price">{reservation.totalPrice.toLocaleString()}원</div>
            {!canOpenPayment && selectedSeatCount > 0 && (
              <p className="warning-text">선택 좌석 수와 인원 수를 맞춰주세요.</p>
            )}
            <button
              type="button"
              className="primary-button full"
              disabled={!canOpenPayment}
              onClick={() => setIsModalOpen(true)}
            >
              다음
            </button>
          </section>
        </aside>
      </div>

      {isModalOpen && (
        <PaymentModal
          totalPrice={reservation.totalPrice}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handlePaymentConfirm}
        />
      )}
    </section>
  );
};

export default ReservePage;
