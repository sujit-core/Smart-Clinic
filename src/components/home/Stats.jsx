
import { motion } from 'motion/react'
import {
  Users,
  Stethoscope,
  CalendarCheck,
  HeartHandshake,
} from 'lucide-react'

import Container from '../common/Container'

const stats = [
  {
    icon: Users,
    value: '5,000+',
    label: 'Happy Patients',
  },
  {
    icon: Stethoscope,
    value: '25+',
    label: 'Expert Doctors',
  },
  {
    icon: CalendarCheck,
    value: '10,000+',
    label: 'Appointments',
  },
  {
    icon: HeartHandshake,
    value: '98%',
    label: 'Patient Satisfaction',
  },
]

export default function Stats() {
  return (
    <section className="relative z-10 bg-white py-10">
      <Container>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center transition hover:-translate-y-1 hover:shadow-lg sm:p-7"
              >
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                  <Icon size={25} />
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {stat.value}
                </h3>

                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
