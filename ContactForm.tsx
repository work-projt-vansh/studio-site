'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

type FormData = {
  name: string
  email: string
  phone: string
  projectType: string
  budget: string
  timeline: string
  message: string
  subscribe: boolean
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-bold mb-6">Send Us Your Project Details</h2>
      
      {submitStatus === 'success' && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-semibold">Thank you for your inquiry!</p>
          <p className="text-green-700 text-sm mt-1">
            We've received your message and will get back to you within 24 hours.
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-semibold">Oops! Something went wrong.</p>
          <p className="text-red-700 text-sm mt-1">
            Please try again or contact us directly via WhatsApp or email.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
            Full Name *
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            type="text"
            id="name"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Email and Phone */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
              Email Address *
            </label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
              Phone / WhatsApp *
            </label>
            <input
              {...register('phone', { required: 'Phone number is required' })}
              type="tel"
              id="phone"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="+91 XXXXX XXXXX"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
            )}
          </div>
        </div>

        {/* Project Type */}
        <div>
          <label htmlFor="projectType" className="block text-sm font-semibold text-slate-900 mb-2">
            Project Type *
          </label>
          <select
            {...register('projectType', { required: 'Please select a project type' })}
            id="projectType"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="">Select a service</option>
            <option value="uiux">UI/UX Design</option>
            <option value="development">Website Development</option>
            <option value="branding">Branding & Logo Design</option>
            <option value="complete">Complete Package (Design + Development)</option>
            <option value="redesign">Redesign / Update Existing Project</option>
            <option value="other">Other (Please specify in description)</option>
          </select>
          {errors.projectType && (
            <p className="mt-1 text-sm text-red-600">{errors.projectType.message}</p>
          )}
        </div>

        {/* Budget and Timeline */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="budget" className="block text-sm font-semibold text-slate-900 mb-2">
              Budget Range *
            </label>
            <select
              {...register('budget', { required: 'Please select a budget range' })}
              id="budget"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="">Select budget range</option>
              <option value="15-50k">₹15,000 - ₹50,000</option>
              <option value="50-100k">₹50,000 - ₹1,00,000</option>
              <option value="100-250k">₹1,00,000 - ₹2,50,000</option>
              <option value="250-500k">₹2,50,000 - ₹5,00,000</option>
              <option value="500k+">₹5,00,000+</option>
              <option value="unsure">Not sure yet</option>
            </select>
            {errors.budget && (
              <p className="mt-1 text-sm text-red-600">{errors.budget.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="timeline" className="block text-sm font-semibold text-slate-900 mb-2">
              Timeline *
            </label>
            <select
              {...register('timeline', { required: 'Please select a timeline' })}
              id="timeline"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="">Select timeline</option>
              <option value="asap">ASAP (Rush project)</option>
              <option value="1month">Within 1 month</option>
              <option value="1-2months">1-2 months</option>
              <option value="2-3months">2-3 months</option>
              <option value="flexible">Flexible / Exploring options</option>
            </select>
            {errors.timeline && (
              <p className="mt-1 text-sm text-red-600">{errors.timeline.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
            Project Description *
          </label>
          <textarea
            {...register('message', { required: 'Please provide project details' })}
            id="message"
            rows={6}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Tell us about your project, goals, target audience, and any specific requirements. The more details you share, the better we can help!"
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
          )}
        </div>

        {/* Subscribe Checkbox */}
        <div className="flex items-start gap-3">
          <input
            {...register('subscribe')}
            type="checkbox"
            id="subscribe"
            className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-2 focus:ring-indigo-500"
          />
          <label htmlFor="subscribe" className="text-sm text-slate-600">
            I'd like to receive occasional design tips and updates from PixelNest
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-8 py-4 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? 'Sending...' : 'Send Project Inquiry →'}
        </button>
      </form>
    </div>
  )
}
