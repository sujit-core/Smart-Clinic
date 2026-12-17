
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

import {
  ArrowRight,
  CalendarDays,
  Clock,
  ShieldCheck,
  HeartPulse,
  CheckCircle2,
} from 'lucide-react'

import Container from '../common/Container'
import Button from '../ui/Button'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

      <Container className="relative grid items-center gap-14 py-16 md:grid-cols-2 lg:py-24">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm sm:text-sm">
            <ShieldCheck size={17} />
            YOUR TRUSTED HEALTHCARE PARTNER
          </div>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Better Care.
            <span className="block text-blue-600">
              Less Waiting.
            </span>
            <span className="block">Healthier Life.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Book appointments with trusted doctors, track your
            live queue and experience a smarter way to manage
            your healthcare journey.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/doctors">
              <Button size="lg" className="w-full shadow-lg shadow-blue-200 sm:w-auto">
                Book Appointment
                <ArrowRight size={19} />
              </Button>
            </Link>

            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Patient Login
              </Button>
            </Link>
          </div>

          {/* Benefits */}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {[
              'Easy Online Booking',
              'Live Queue Updates',
              'Secure Records',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm"
              >
                <CheckCircle2 size={17} className="text-emerald-500" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-5 rounded-[3rem] bg-blue-200/40 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1200"
              alt="Healthcare professional in a clinic"
              className="h-[350px] w-full object-cover sm:h-[480px]"
            />
          </div>

          {/* Floating appointment card */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -left-3 top-8 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8 sm:p-5"
          >
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <CalendarDays size={25} />
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Simple Booking
              </p>
              <p className="text-sm font-bold text-slate-900">
                Book Anytime
              </p>
            </div>
          </motion.div>

          {/* Floating queue card */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -bottom-7 right-2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-right-8 sm:p-5"
          >
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Clock size={25} />
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Smart Queue
              </p>
              <p className="text-sm font-bold text-slate-900">
                Real-Time Tracking
              </p>
            </div>
          </motion.div>

        </motion.div>
      </Container>
    </section>
  )
}
