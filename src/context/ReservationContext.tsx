import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Reservation, SelectedSeat } from '../types/ticket';

const ADULT_PRICE = 15000;
const TEEN_PRICE = 10000;

type ReservationContextValue = {
  reservation: Reservation;
  setGame: (gameId: string) => void;
  toggleSeat: (seat: SelectedSeat) => void;
  setPeopleCount: (adultCount: number, teenCount: number) => void;
  setPaymentMethod: (paymentMethod: string) => void;
  resetReservation: () => void;
};

const initialReservation: Reservation = {
  gameId: '',
  seats: [],
  adultCount: 0,
  teenCount: 0,
  totalPrice: 0
};

const ReservationContext = createContext<ReservationContextValue | null>(null);

// [조건-전역상태] 예매 정보는 여러 페이지에서 필요하므로 Context API로 전역 상태를 관리합니다.
export const ReservationProvider = ({ children }: { children: ReactNode }) => {
  // [조건-Hook] useState: 선택 경기, 좌석, 인원, 결제수단을 상태로 관리합니다.
  const [reservation, setReservation] = useState<Reservation>(initialReservation);

  const calculatePrice = (adultCount: number, teenCount: number) => {
    return adultCount * ADULT_PRICE + teenCount * TEEN_PRICE;
  };

  const setGame = (gameId: string) => {
    setReservation({ ...initialReservation, gameId });
  };

  const toggleSeat = (seat: SelectedSeat) => {
    setReservation((prev) => {
      const exists = prev.seats.some((item) => item.id === seat.id);
      const nextSeats = exists
        ? prev.seats.filter((item) => item.id !== seat.id)
        : [...prev.seats, seat];

      return {
        ...prev,
        seats: nextSeats,
        adultCount: 0,
        teenCount: 0,
        totalPrice: 0
      };
    });
  };

  const setPeopleCount = (adultCount: number, teenCount: number) => {
    setReservation((prev) => ({
      ...prev,
      adultCount,
      teenCount,
      totalPrice: calculatePrice(adultCount, teenCount)
    }));
  };

  const setPaymentMethod = (paymentMethod: string) => {
    setReservation((prev) => ({ ...prev, paymentMethod }));
  };

  const resetReservation = () => setReservation(initialReservation);

  // [조건-Hook] useMemo: Context 값이 불필요하게 재생성되는 것을 줄입니다.
  const value = useMemo(
    () => ({ reservation, setGame, toggleSeat, setPeopleCount, setPaymentMethod, resetReservation }),
    [reservation]
  );

  return <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>;
};

export const useReservation = () => {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservation must be used within ReservationProvider');
  }
  return context;
};
