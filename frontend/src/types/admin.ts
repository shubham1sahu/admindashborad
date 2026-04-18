export type TableStatus = 'AVAILABLE' | 'RESERVED' | 'OCCUPIED';
export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'REJECTED';

export interface RestaurantTable {
  tableId: number;
  tableNumber: string;
  capacity: number;
  status: TableStatus;
  location: string;
  floorNumber: number;
  createdDate: string;
}

export interface Reservation {
  reservationId: number;
  userId: number;
  tableId: number;
  reservationDate: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  status: ReservationStatus;
  specialRequests: string;
}

export interface OccupancySummary {
  total: number;
  available: number;
  reserved: number;
  occupied: number;
}

export interface FloorOccupancy {
  generatedAt: string;
  floors: Record<string, RestaurantTable[]>;
  summary: OccupancySummary;
}
