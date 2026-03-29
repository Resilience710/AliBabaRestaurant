import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { useLanguage } from '../contexts/LanguageContext'
import { emailjsConfig } from '../config/env'

interface FormData {
  name: string
  phone: string
  date: string
  time: string
  guests: string
  specialRequests: string
}

const INITIAL: FormData = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  specialRequests: '',
}

const TIME_SLOTS = Array.from({ length: 24 }, (_, i) => {
  const hour = Math.floor(i / 2) + 12
  const min = i % 2 === 0 ? '00' : '30'
  if (hour > 23) return null
  return `${hour}:${min}`
}).filter(Boolean) as string[]

// Today's date in YYYY-MM-DD format for the min date constraint
function todayString() {
  return new Date().toISOString().split('T')[0]
}

function SuccessModal({ data, onClose }: { data: FormData; onClose: () => void }) {
  const { t } = useLanguage()
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-charcoal-800 border border-cream/15 max-w-md w-full p-8 text-center shadow-2xl"
        initial={{ scale: 0.9, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Flame icon */}
        <div className="text-5xl mb-5">🔥</div>

        <h3 className="font-serif text-2xl text-cream mb-2">{t('reservations.success.title')}</h3>
        <p className="text-cream/60 text-sm leading-relaxed mb-6">
          {t('reservations.success.body')}
        </p>

        {/* Summary */}
        <div className="bg-charcoal border border-cream/10 p-5 text-left space-y-2.5 mb-7">
          {[
            { label: t('reservations.form.name'), value: data.name },
            { label: t('reservations.form.date'), value: data.date },
            { label: t('reservations.form.time'), value: data.time },
            { label: t('reservations.form.guests'), value: `${data.guests} ${t('reservations.form.guests.unit')}` },
            { label: t('reservations.form.phone'), value: data.phone },
          ].map(row => (
            <div key={row.label} className="flex justify-between gap-4 text-sm">
              <span className="text-cream/40 flex-shrink-0">{row.label}</span>
              <span className="text-cream text-right">{row.value}</span>
            </div>
          ))}
        </div>

        <button onClick={onClose} className="btn-primary w-full text-[11px]">
          {t('reservations.success.close')}
        </button>
      </motion.div>
    </motion.div>
  )
}

interface FieldProps {
  label: string
  required?: boolean
  children: React.ReactNode
}
function Field({ label, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-cream/60 text-[11px] tracking-[0.2em] uppercase font-medium">
        {label}
        {required && <span className="text-terracotta ml-1">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full bg-charcoal border border-cream/15 text-cream placeholder-cream/25 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors duration-200'

export default function ReservationForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { t } = useLanguage()

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFormData(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    if (!emailjsConfig.isConfigured) {
      // Dev mode: simulate success after a short delay
      await new Promise(r => setTimeout(r, 1200))
      setSuccess(true)
      setSubmitting(false)
      return
    }

    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: formData.name,
          phone: formData.phone,
          date: formData.date,
          time: formData.time,
          guests: formData.guests,
          special_requests: formData.specialRequests || '—',
        },
        { publicKey: emailjsConfig.publicKey }
      )
      setSuccess(true)
    } catch {
      setError(t('reservations.error'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">

        {/* Name + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label={t('reservations.form.name')} required>
            <input
              type="text"
              placeholder="Ali Yıldız"
              value={formData.name}
              onChange={set('name')}
              required
              minLength={2}
              className={inputClass}
            />
          </Field>
          <Field label={t('reservations.form.phone')} required>
            <input
              type="tel"
              placeholder="+90 5__ ___ __ __"
              value={formData.phone}
              onChange={set('phone')}
              required
              className={inputClass}
            />
          </Field>
        </div>

        {/* Date + Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label={t('reservations.form.date')} required>
            <input
              type="date"
              min={todayString()}
              value={formData.date}
              onChange={set('date')}
              required
              className={`${inputClass} [color-scheme:dark]`}
            />
          </Field>
          <Field label={t('reservations.form.time')} required>
            <select
              value={formData.time}
              onChange={set('time')}
              required
              className={inputClass}
            >
              <option value="" disabled>{t('reservations.form.time.placeholder')}</option>
              {TIME_SLOTS.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </Field>
        </div>

        {/* Guests */}
        <Field label={t('reservations.form.guests')} required>
          <select
            value={formData.guests}
            onChange={set('guests')}
            required
            className={inputClass}
          >
            {Array.from({ length: 20 }, (_, i) => i + 1).map(n => (
              <option key={n} value={String(n)}>
                {n} {t('reservations.form.guests.unit')}
              </option>
            ))}
          </select>
        </Field>

        {/* Special Requests */}
        <Field label={t('reservations.form.special')}>
          <textarea
            placeholder={t('reservations.form.special.placeholder')}
            value={formData.specialRequests}
            onChange={set('specialRequests')}
            rows={3}
            className={`${inputClass} resize-none`}
          />
        </Field>

        {/* Error */}
        {error && (
          <div className="border border-red-500/40 bg-red-500/10 text-red-400 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full text-[11px] relative disabled:opacity-60 disabled:cursor-not-allowed mt-2"
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {t('reservations.form.submitting')}
            </span>
          ) : (
            t('reservations.form.submit')
          )}
        </button>

        <p className="text-cream/25 text-[10px] text-center tracking-wide">
          {t('reservations.form.note')}
        </p>
      </form>

      <AnimatePresence>
        {success && (
          <SuccessModal
            data={formData}
            onClose={() => { setSuccess(false); setFormData(INITIAL) }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
