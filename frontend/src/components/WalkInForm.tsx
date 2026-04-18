import { FormEvent, useState } from 'react';

interface WalkInFormProps {
  onAssign: (payload: {
    customerName: string;
    tableId: number;
    reservationDate: string;
    startTime: string;
    endTime: string;
    guestCount: number;
    specialRequests: string;
  }) => Promise<void>;
}

export function WalkInForm({ onAssign }: WalkInFormProps) {
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    customerName: '',
    tableId: 1,
    reservationDate: today,
    startTime: '12:00',
    endTime: '13:00',
    guestCount: 2,
    specialRequests: ''
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await onAssign(form);
    setForm((prev) => ({ ...prev, customerName: '', specialRequests: '' }));
  };

  return (
    <form onSubmit={submit} className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Assign Walk-in Customer</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <input className="rounded border p-2" placeholder="Customer name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
        <input className="rounded border p-2" type="number" min={1} placeholder="Table ID" value={form.tableId} onChange={(e) => setForm({ ...form, tableId: Number(e.target.value) })} required />
        <input className="rounded border p-2" type="date" value={form.reservationDate} onChange={(e) => setForm({ ...form, reservationDate: e.target.value })} required />
        <input className="rounded border p-2" type="number" min={1} placeholder="Guests" value={form.guestCount} onChange={(e) => setForm({ ...form, guestCount: Number(e.target.value) })} required />
        <input className="rounded border p-2" type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} required />
        <input className="rounded border p-2" type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} required />
      </div>
      <textarea className="mt-3 w-full rounded border p-2" placeholder="Special requests" value={form.specialRequests} onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} />
      <button type="submit" className="mt-3 rounded bg-indigo-600 px-3 py-2 text-white">Assign Table</button>
    </form>
  );
}
