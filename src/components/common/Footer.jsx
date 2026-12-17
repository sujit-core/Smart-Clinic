
import {
  HeartPulse,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react'

import Container from './Container'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-2 text-white">
                <HeartPulse size={24} />
              </div>

              <h2 className="text-xl font-bold text-white">
                SmartClinic
              </h2>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              Making healthcare smarter through online appointments,
              live queue tracking and digital healthcare services.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white">Quick Links</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a href="/" className="hover:text-blue-400">Home</a>
              <a href="/doctors" className="hover:text-blue-400">Find Doctors</a>
              <a href="/appointments" className="hover:text-blue-400">Appointments</a>
              <a href="/login" className="hover:text-blue-400">Login</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Our Services</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <p>Online Appointment</p>
              <p>Live Queue Tracking</p>
              <p>Digital Prescription</p>
              <p>Online Payment</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Contact Us</h3>

            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <p className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-400" />
                Kathmandu, Nepal
              </p>

              <p className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400" />
                +977 9800000000
              </p>

              <p className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400" />
                info@smartclinic.com
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} SmartClinic. All rights reserved.
        </div>
      </Container>
    </footer>
  )
}
