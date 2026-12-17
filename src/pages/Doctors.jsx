
import { Stethoscope } from 'lucide-react'

export default function Doctors() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <Stethoscope className="text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-slate-900">
            Find Doctors
          </h1>
        </div>

        <p className="mt-4 text-slate-500">
          Explore available doctors and book your appointments.
        </p>
      </div>
    </div>
  )
}
