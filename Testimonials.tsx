'use client'

import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'

const testimonials = [
  {
    quote: "PixelNest transformed our entire brand. The website they built generated 5x more leads in the first month alone. Their attention to detail and professionalism is unmatched.",
    author: "Priya Sharma",
    role: "Founder, TechStart Solutions",
    rating: 5,
  },
  {
    quote: "Working with PixelNest was seamless. They understood our vision immediately and delivered a product that exceeded expectations. Highly recommend for anyone serious about their digital presence.",
    author: "Rahul Mehta",
    role: "CEO, UrbanCart",
    rating: 5,
  },
  {
    quote: "Best design agency I've worked with in India. Modern designs, clean code, and they actually delivered on time. Worth every rupee.",
    author: "Anjali Verma",
    role: "Product Lead, FinFlow App",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by Founders and{' '}
            <span className="text-gradient bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Business Owners
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Don't just take our word for it — here's what our clients have to say.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-800 rounded-2xl p-8 hover:bg-slate-700 transition-colors duration-300"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
