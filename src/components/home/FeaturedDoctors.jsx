
import { motion } from 'motion/react'
import { ArrowRight, Star, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

import Container from '../common/Container'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import SectionHeader from '../ui/SectionHeader'

const doctors = [
  {
    name: 'Dr. Anisha Sharma',
    specialty: 'Cardiologist',
    experience: '8 Years Experience',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600',
  },
  {
    name: 'Dr. Rajesh Thapa',
    specialty: 'Neurologist',
    experience: '10 Years Experience',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600',
  },
  {
    name: 'Dr. Sarah Karki',
    specialty: 'Dermatologist',
    experience: '6 Years Experience',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600',
  },
]

export default function FeaturedDoctors() {
  return (
    <section id="doctors" className="scroll-mt-24 bg-white py-20 lg:py-24">
      <Container>
        <SectionHeader
          eyebrow="OUR MEDICAL TEAM"
          title="Meet Our Expert Doctors"
          description="Explore our sample doctor profiles and find the right specialist for your healthcare needs."
          action={
            <Link to="/doctors">
              <Button variant="outline">
                View All Doctors
                <ArrowRight size={17} />
              </Button>
            </Link>
          }
        />

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={doctor.image}
                  alt={`Sample profile of ${doctor.name}`}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4">
                  <Badge variant="success">Sample Profile</Badge>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="info">{doctor.specialty}</Badge>

                  <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                    <Star size={16} fill="currentColor" />
                    {doctor.rating}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {doctor.name}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={16} />
                  {doctor.experience}
                </p>

                <Link
                  to="/doctors"
                  className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-blue-600"
                >
                  View Profile
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
