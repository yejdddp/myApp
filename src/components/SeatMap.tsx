import type { SelectedSeat } from '../types/ticket';
import { seats } from '../data/seats';

// [조건-컴포넌트] 좌석 선택 지도 컴포넌트입니다.
const SeatMap = ({ selectedSeats, onToggle }: { selectedSeats: SelectedSeat[]; onToggle: (seat: SelectedSeat) => void }) => {
  return (
    <section className="stadium-card">
      <div className="field-label">경기장 / 무대방향</div>
      <div className="seat-map">
        {seats.map((seat) => {
          const selected = selectedSeats.some((item) => item.id === seat.id);
          return (
            <button
              key={seat.id}
              type="button"
              className={`seat ${selected ? 'selected' : ''}`}
              onClick={() => onToggle(seat)}
              aria-label={`${seat.block} ${seat.id}`}
            >
              {seat.id}
            </button>
          );
        })}
      </div>
      <div className="seat-legend">
        <span><i className="legend-box" /> 선택 가능</span>
        <span><i className="legend-box selected-box" /> 선택 좌석</span>
      </div>
    </section>
  );
};

export default SeatMap;
