
import {
  HeartPulse,
  CalendarDays,
  Clock,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import Container from '../components/common/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SectionHeader from '../components/ui/SectionHeader'

const services = [
  {
    icon: CalendarDays,
    title: 'Online Appointment',
    description: 'Book appointments with your preferred doctors.',
  },
  {
    icon: Clock,
    title: 'Live Queue Tracking',
    description: 'Check your queue position and waiting status.',
  },
  {
    icon: HeartPulse,
    title: 'Digital Healthcare',
    description: 'Access prescriptions and appointment history.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="overflow-hidden bg-slate-50">
        <Container className="grid items-center gap-12 py-16 md:grid-cols-2 lg:py-24">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <ShieldCheck size={18} />
              Smarter Healthcare Experience
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Your Health,
              <span className="block text-blue-600">
                Our Priority.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
              Book doctor appointments online, track your live
              queue, and enjoy a smarter healthcare experience
              without waiting hours at the clinic.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/doctors">
                <Button size="lg" className="w-full sm:w-auto">
                  Book Appointment
                  <ArrowRight size={19} />
                </Button>
              </Link>

              <Link to="/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Patient Login
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CalendarDays size={18} className="text-blue-600" />
                Easy Booking
              </span>

              <span className="flex items-center gap-2">
                <Clock size={18} className="text-blue-600" />
                Live Queue
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-blue-100 blur-2xl" />

            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1000"
              alt="Healthcare professional"
              className="relative h-[320px] w-full rounded-3xl object-cover shadow-2xl sm:h-[450px]"
            />

            <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <Clock size={24} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    Live Queue Tracking
                  </p>
                  <p className="text-xs text-slate-500">
                    Know your waiting position
                  </p>
                </div>
              </div>
            </div>
          </div>

        </Container>
      </section>

      {/* Services Section */}
      <section className="bg-white py-20">
        <Container>

          <SectionHeader
            eyebrow="OUR SERVICES"
            title="Healthcare Made Easier"
            description="Everything you need for a better clinic experience."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon

              return (
                <Card key={service.title} className="hover:border-blue-200">
                  <div className="inline-flex rounded-xl bg-blue-50 p-4 text-blue-600">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-500">
                    {service.description}
                  </p>
                </Card>
              )
            })}
          </div>

        </Container>
      </section>
    </>
  )
}
