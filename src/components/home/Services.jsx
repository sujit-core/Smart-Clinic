
import { motion } from 'motion/react'
import {
  CalendarDays,
  Clock,
  FileHeart,
  CreditCard,
  BellRing,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'

import Container from '../common/Container'
import Card from '../ui/Card'
import SectionHeader from '../ui/SectionHeader'

const services = [
  {
    icon: CalendarDays,
    title: 'Online Appointment',
    description: 'Book your preferred doctor and select available appointment slots easily.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Clock,
    title: 'Live Queue Tracking',
    description: 'Monitor your current queue position and waiting progress in real time.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: FileHeart,
    title: 'E-Prescription',
    description: 'Access your digital prescriptions and medical documents securely.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: CreditCard,
    title: 'Online Payment',
    description: 'Pay your appointment advance fee through a secure payment process.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: BellRing,
    title: 'Smart Notifications',
    description: 'Receive appointment reminders and important clinic updates.',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Health Records',
    description: 'Keep your appointment and prescription information organized.',
    color: 'bg-cyan-50 text-cyan-600',
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-slate-50 py-20 lg:py-24">
      <Container>
        <SectionHeader
          eyebrow="WHAT WE OFFER"
          title="Healthcare Services Designed Around You"
          description="Everything you need to manage your clinic experience in one simple platform."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card className="group h-full border-transparent hover:border-blue-100">
                  <div className={`inline-flex rounded-2xl p-4 ${service.color}`}>
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-600">
                    Learn More
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

