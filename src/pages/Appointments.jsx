
import { CalendarDays } from 'lucide-react'

export default function Appointments() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <CalendarDays className="text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-slate-900">
            Appointments
          </h1>
        </div>

        <p className="mt-4 text-slate-500">
          Manage your clinic appointments here.
        </p>
      </div>
    </div>
  )
}
