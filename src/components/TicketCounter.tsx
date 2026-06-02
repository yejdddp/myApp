// [조건-컴포넌트] 어른/청소년 인원 선택 컴포넌트입니다.
const TicketCounter = ({
  selectedSeatCount,
  adultCount,
  teenCount,
  onChange
}: {
  selectedSeatCount: number;
  adultCount: number;
  teenCount: number;
  onChange: (adultCount: number, teenCount: number) => void;
}) => {
  const makeOptions = (max: number) => Array.from({ length: max + 1 }, (_, index) => index);
  const teenMax = selectedSeatCount - adultCount;
  const adultMax = selectedSeatCount - teenCount;

  return (
    <section className="panel">
      <h3>인원 선택</h3>
      <p className="helper-text">선택한 좌석 수와 어른·청소년 인원 합계가 같아야 합니다.</p>

      <div className="counter-row">
        <label>어른 <span>15,000원</span></label>
        <select value={adultCount} onChange={(event) => onChange(Number(event.target.value), teenCount)}>
          {makeOptions(adultMax).map((count) => <option key={count} value={count}>{count}명</option>)}
        </select>
      </div>

      <div className="counter-row">
        <label>청소년 <span>10,000원</span></label>
        <select value={teenCount} onChange={(event) => onChange(adultCount, Number(event.target.value))}>
          {makeOptions(teenMax).map((count) => <option key={count} value={count}>{count}명</option>)}
        </select>
      </div>
    </section>
  );
};

export default TicketCounter;
