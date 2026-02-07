'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const projects = [
  {
    title: 'MasalaStreet Restaurant',
    description: 'Complete website redesign and branding for modern Indian dining',
    tags: ['Branding', 'Web Design', 'Development'],
    image: '/images/portfolio/masalastreet.jpg',
    color: 'from-orange-500 to-red-600',
  },
  {
    title: 'CloudMetrics SaaS Dashboard',
    description: 'Intuitive analytics dashboard that increased user engagement by 67%',
    tags: ['UI/UX Design', 'Product Design'],
    image: '/images/portfolio/cloudmetrics.jpg',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'FitFusion Fitness Brand',
    description: 'Bold brand identity and website that drove 3x membership growth',
    tags: ['Branding', 'Web Development'],
    image: '/images/portfolio/fitfusion.jpg',
    color: 'from-violet-500 to-purple-600',
  },
]

export default function Portfolio() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Recent Projects That{' '}
            <span className="text-gradient">Speak for Themselves</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            See how we've helped businesses transform their digital presence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                {/* Placeholder gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                  <div className="text-center text-white p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="font-semibold">Project Preview</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2 text-slate-900 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-600 mb-4">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center px-8 py-4 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300"
          >
            View Full Portfolio
            <ArrowRightIcon className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
