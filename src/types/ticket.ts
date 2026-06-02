export type Team = {
  id: string;
  name: string;
  stadium: string;
  color: string;
};

export type Game = {
  id: string;
  teamId: string;
  opponent: string;
  date: string;
  time: string;
  stadium: string;
};

export type SelectedSeat = {
  id: string;
  block: string;
};

export type Reservation = {
  gameId: string;
  seats: SelectedSeat[];
  adultCount: number;
  teenCount: number;
  totalPrice: number;
  paymentMethod?: string;
};
