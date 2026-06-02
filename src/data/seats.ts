import type { SelectedSeat } from '../types/ticket';

export const seats: SelectedSeat[] = Array.from({ length: 50 }, (_, index) => ({
  id: `S${String(index + 1).padStart(2, '0')}`,
  block: index < 25 ? '1루 응원석' : '3루 응원석'
}));
