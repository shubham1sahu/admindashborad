import { FloorOccupancy, TableStatus } from '../types/admin';

interface FloorMapProps {
  floorOccupancy: FloorOccupancy | null;
  onStatusChange: (tableId: number, status: TableStatus) => Promise<void>;
}

const statusColorMap: Record<TableStatus, string> = {
  AVAILABLE: 'bg-emerald-200 text-emerald-800',
  RESERVED: 'bg-amber-200 text-amber-800',
  OCCUPIED: 'bg-rose-200 text-rose-800'
};

export function FloorMap({ floorOccupancy, onStatusChange }: FloorMapProps) {
  if (!floorOccupancy) {
    return <div className="rounded-xl bg-white p-4 shadow-sm">No floor data.</div>;
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Real-time Floor Map / Occupancy</h2>
        <div className="text-sm text-slate-500">
          Total: {floorOccupancy.summary.total} | Available: {floorOccupancy.summary.available} | Reserved: {floorOccupancy.summary.reserved} | Occupied: {floorOccupancy.summary.occupied}
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(floorOccupancy.floors).map(([floor, tables]) => (
          <div key={floor}>
            <h3 className="mb-2 font-medium">Floor {floor}</h3>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {tables.map((table) => (
                <div key={table.tableId} className={`rounded-lg border p-3 ${statusColorMap[table.status]}`}>
                  <div className="font-semibold">{table.tableNumber}</div>
                  <div className="text-xs">Capacity: {table.capacity}</div>
                  <div className="text-xs">Location: {table.location}</div>
                  <select
                    className="mt-2 w-full rounded border bg-white p-1 text-xs text-slate-700"
                    value={table.status}
                    onChange={(e) => onStatusChange(table.tableId, e.target.value as TableStatus)}
                  >
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="RESERVED">RESERVED</option>
                    <option value="OCCUPIED">OCCUPIED</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
