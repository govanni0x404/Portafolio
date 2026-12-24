import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'
const SLOW_NOTICE_MS = 4000

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()
  const [status, setStatus] = useState(null)
  const [isSlow, setIsSlow] = useState(false)

  // The free Render instance sleeps when idle and takes up to a minute to
  // start, so wake it up on page load, before the visitor submits the form.
  useEffect(() => {
    axios.get(`${API_URL}/health`).catch(() => {})
  }, [])

  const onSubmit = async (data) => {
    setStatus(null)
    const slowTimer = setTimeout(() => setIsSlow(true), SLOW_NOTICE_MS)
    try {
      await axios.post(`${API_URL}/contact`, data)
      setStatus({ type: 'success', message: 'Mensaje enviado. ¡Gracias por escribir!' })
      reset()
    } catch (error) {
      const message =
        error.response?.data?.message || 'No se pudo enviar el mensaje. Intenta de nuevo.'
      setStatus({ type: 'error', message })
    } finally {
      clearTimeout(slowTimer)
      setIsSlow(false)
    }
  }

  return (
    <section id="contacto" className="mx-auto max-w-2xl px-6 py-20">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Contacto</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        ¿Tienes un proyecto en mente? Escríbeme.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4" noValidate>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            {...register('name', {
              required: 'El nombre es obligatorio',
              maxLength: { value: 100, message: 'El nombre no puede superar los 100 caracteres' },
            })}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            {...register('email', {
              required: 'El email es obligatorio',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email inválido' },
              maxLength: { value: 200, message: 'El email no puede superar los 200 caracteres' },
            })}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Mensaje
          </label>
          <textarea
            id="message"
            rows={5}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            {...register('message', {
              required: 'El mensaje es obligatorio',
              maxLength: { value: 2000, message: 'El mensaje no puede superar los 2000 caracteres' },
            })}
          />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
        >
          {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
        </button>

        {isSlow && (
          <p role="status" className="text-sm text-slate-600 dark:text-slate-300">
            El servidor está despertando. Puede tardar hasta un minuto, no cierres la página.
          </p>
        )}

        {status && (
          <p
            className={`text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-500'}`}
          >
            {status.message}
          </p>
        )}
      </form>
    </section>
  )
}
