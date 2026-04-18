import { useEffect } from 'react';
import { FloorMap } from '../components/FloorMap';
import { ReservationTable } from '../components/ReservationTable';
import { WalkInForm } from '../components/WalkInForm';
import { useAdminStore } from '../store/adminStore';

export function AdminDashboardPage() {
  const {
    selectedDate,
    reservations,
    floorOccupancy,
    loading,
    error,
    setSelectedDate,
    loadDashboard,
    confirmReservation,
    rejectReservation,
    cancelReservation,
    assignWalkIn,
    updateTableStatus
  } = useAdminStore();

  useEffect(() => {
    void loadDashboard(selectedDate);
    const interval = setInterval(() => {
      void loadDashboard(selectedDate);
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedDate, loadDashboard]);

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-4">
      <header className="rounded-xl bg-slate-900 p-4 text-white">
        <h1 className="text-2xl font-bold">RTROM Admin Controls</h1>
        <p className="text-sm text-slate-200">Reservations, walk-ins, and live floor occupancy management.</p>
      </header>

      <section className="rounded-xl bg-white p-4 shadow-sm">
        <label className="text-sm font-medium">Reservation Date</label>
        <input
          className="ml-3 rounded border p-2"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </section>

      {loading && <div className="rounded bg-blue-100 p-3 text-blue-700">Loading admin data...</div>}
      {error && <div className="rounded bg-rose-100 p-3 text-rose-700">{error}</div>}

      <ReservationTable
        reservations={reservations}
        onConfirm={(id) => void confirmReservation(id)}
        onReject={(id) => void rejectReservation(id)}
        onCancel={(id) => void cancelReservation(id)}
      />

      <WalkInForm onAssign={(payload) => assignWalkIn(payload)} />

      <FloorMap floorOccupancy={floorOccupancy} onStatusChange={updateTableStatus} />
    </div>
  );
}
