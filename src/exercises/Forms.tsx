// Exercise 10 - Registration Form
import { useState } from 'react'
import type { FormEvent } from 'react'

type Registration = {
  name: string
  email: string
  phone: string
}

const emptyForm: Registration = { name: '', email: '', phone: '' }

export default function RegistrationForm() {
  const [form, setForm] = useState<Registration>(emptyForm)
  const [errors, setErrors] = useState<Registration>(emptyForm)
  const [submitted, setSubmitted] = useState<Registration | null>(null)

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const values = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    }
    const nextErrors = {
      name: values.name ? '' : 'Enter your name.',
      email: values.email ? '' : 'Enter your email.',
      phone: values.phone ? '' : 'Enter your phone number.',
    }

    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.email || nextErrors.phone) return

    setSubmitted(values)
    setForm(emptyForm)
  }

  return (
    <div>
      <form className="registration-form" onSubmit={submitForm} noValidate>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" autoComplete="name" required value={form.name}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined}
            onChange={(event) => setForm({ ...form, name: event.target.value })} />
          {errors.name && <p className="unavailable" id="name-error" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" required value={form.email}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined}
            onChange={(event) => setForm({ ...form, email: event.target.value })} />
          {errors.email && <p className="unavailable" id="email-error" role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone">Phone number</label>
          <input id="phone" type="tel" autoComplete="tel" required value={form.phone}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined}
            onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          {errors.phone && <p className="unavailable" id="phone-error" role="alert">{errors.phone}</p>}
        </div>
        <button type="submit">Register</button>
      </form>
      {submitted && (
        <section>
          <h3>Submitted information</h3>
          <p>Name: {submitted.name}</p>
          <p>Email: {submitted.email}</p>
          <p>Phone: {submitted.phone}</p>
        </section>
      )}
    </div>
  )
}
