import { apiClient } from './client';
import { FloorOccupancy, Reservation, RestaurantTable, TableStatus } from '../types/admin';

export interface WalkInPayload {
  customerName: string;
  tableId: number;
  reservationDate: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  specialRequests?: string;
}

export const adminApi = {
  getTables: async (): Promise<RestaurantTable[]> => {
    const { data } = await apiClient.get<RestaurantTable[]>('/tables');
    return data;
  },
  getReservationsByDate: async (date: string): Promise<Reservation[]> => {
    const { data } = await apiClient.get<Reservation[]>('/reservations', { params: { date } });
    return data;
  },
  confirmReservation: async (id: number): Promise<Reservation> => {
    const { data } = await apiClient.put<Reservation>(`/reservations/${id}/confirm`);
    return data;
  },
  rejectReservation: async (id: number): Promise<Reservation> => {
    const { data } = await apiClient.put<Reservation>(`/reservations/${id}/reject`);
    return data;
  },
  cancelReservation: async (id: number): Promise<Reservation> => {
    const { data } = await apiClient.put<Reservation>(`/reservations/${id}/cancel`);
    return data;
  },
  updateTableStatus: async (id: number, status: TableStatus): Promise<RestaurantTable> => {
    const { data } = await apiClient.put<RestaurantTable>(`/tables/${id}/status`, { status });
    return data;
  },
  assignWalkIn: async (payload: WalkInPayload): Promise<Reservation> => {
    const { data } = await apiClient.post<Reservation>('/reservations/walk-in', payload);
    return data;
  },
  getFloorOccupancy: async (): Promise<FloorOccupancy> => {
    const { data } = await apiClient.get<FloorOccupancy>('/tables/occupancy');
    return data;
  }
};
