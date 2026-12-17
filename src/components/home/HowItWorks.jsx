
import { motion } from 'motion/react'
import {
  Search,
  CalendarCheck,
  ClipboardCheck,
} from 'lucide-react'

import Container from '../common/Container'
import SectionHeader from '../ui/SectionHeader'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Find Your Doctor',
    description: 'Explore doctors by department, specialization and availability.',
  },
  {
    icon: CalendarCheck,
    number: '02',
    title: 'Book Appointment',
    description: 'Choose your preferred date and available appointment slot.',
  },
  {
    icon: ClipboardCheck,
    number: '03',
    title: 'Track Your Queue',
    description: 'Check in at the clinic and follow your queue progress.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeader
          eyebrow="SIMPLE PROCESS"
          title="Your Healthcare Journey in 3 Steps"
          description="Getting access to healthcare has never been easier."
        />

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-200">
                  <Icon size={34} />

                  <span className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-50 bg-white text-xs font-extrabold text-blue-600">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
