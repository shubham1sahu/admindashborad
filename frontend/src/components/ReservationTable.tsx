import { Reservation } from '../types/admin';

interface ReservationTableProps {
  reservations: Reservation[];
  onConfirm: (id: number) => void;
  onReject: (id: number) => void;
  onCancel: (id: number) => void;
}

export function ReservationTable({ reservations, onConfirm, onReject, onCancel }: ReservationTableProps) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Reservations by Date</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="py-2">Reservation</th>
              <th className="py-2">Table</th>
              <th className="py-2">Time</th>
              <th className="py-2">Guests</th>
              <th className="py-2">Status</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation.reservationId} className="border-b">
                <td className="py-2">#{reservation.reservationId}</td>
                <td className="py-2">{reservation.tableId}</td>
                <td className="py-2">{reservation.startTime} - {reservation.endTime}</td>
                <td className="py-2">{reservation.guestCount}</td>
                <td className="py-2">{reservation.status}</td>
                <td className="flex gap-2 py-2">
                  <button className="rounded bg-emerald-500 px-2 py-1 text-white" onClick={() => onConfirm(reservation.reservationId)}>Confirm</button>
                  <button className="rounded bg-amber-500 px-2 py-1 text-white" onClick={() => onReject(reservation.reservationId)}>Reject</button>
                  <button className="rounded bg-rose-500 px-2 py-1 text-white" onClick={() => onCancel(reservation.reservationId)}>Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
