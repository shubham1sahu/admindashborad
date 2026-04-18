import { create } from 'zustand';
import { adminApi, WalkInPayload } from '../api/adminApi';
import { FloorOccupancy, Reservation, RestaurantTable, TableStatus } from '../types/admin';

interface AdminState {
  selectedDate: string;
  reservations: Reservation[];
  tables: RestaurantTable[];
  floorOccupancy: FloorOccupancy | null;
  loading: boolean;
  error: string | null;
  setSelectedDate: (date: string) => void;
  loadDashboard: (date: string) => Promise<void>;
  confirmReservation: (id: number) => Promise<void>;
  rejectReservation: (id: number) => Promise<void>;
  cancelReservation: (id: number) => Promise<void>;
  assignWalkIn: (payload: WalkInPayload) => Promise<void>;
  updateTableStatus: (id: number, status: TableStatus) => Promise<void>;
}

const today = new Date().toISOString().slice(0, 10);

export const useAdminStore = create<AdminState>((set, get) => ({
  selectedDate: today,
  reservations: [],
  tables: [],
  floorOccupancy: null,
  loading: false,
  error: null,
  setSelectedDate: (date) => set({ selectedDate: date }),

  loadDashboard: async (date: string) => {
    set({ loading: true, error: null });
    try {
      const [reservations, tables, floorOccupancy] = await Promise.all([
        adminApi.getReservationsByDate(date),
        adminApi.getTables(),
        adminApi.getFloorOccupancy()
      ]);
      set({ reservations, tables, floorOccupancy, loading: false });
    } catch {
      set({ loading: false, error: 'Unable to load admin dashboard.' });
    }
  },

  confirmReservation: async (id) => {
    await adminApi.confirmReservation(id);
    await get().loadDashboard(get().selectedDate);
  },

  rejectReservation: async (id) => {
    await adminApi.rejectReservation(id);
    await get().loadDashboard(get().selectedDate);
  },

  cancelReservation: async (id) => {
    await adminApi.cancelReservation(id);
    await get().loadDashboard(get().selectedDate);
  },

  assignWalkIn: async (payload) => {
    await adminApi.assignWalkIn(payload);
    await get().loadDashboard(get().selectedDate);
  },

  updateTableStatus: async (id, status) => {
    await adminApi.updateTableStatus(id, status);
    await get().loadDashboard(get().selectedDate);
  }
}));
