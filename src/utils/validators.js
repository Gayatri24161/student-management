const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateStudent(values) {
  const errors = {}

  const name = (values?.name ?? '').trim()
  const email = (values?.email ?? '').trim()
  const ageRaw = values?.age ?? ''
  const age = typeof ageRaw === 'number' ? ageRaw : Number(String(ageRaw).trim())

  if (!name) errors.name = 'Name is required.'
  if (!email) errors.email = 'Email is required.'
  else if (!emailRegex.test(email)) errors.email = 'Enter a valid email address.'

  if (String(ageRaw).trim() === '') errors.age = 'Age is required.'
  else if (!Number.isFinite(age)) errors.age = 'Age must be a number.'
  else if (!Number.isInteger(age)) errors.age = 'Age must be a whole number.'
  else if (age < 1 || age > 120) errors.age = 'Age must be between 1 and 120.'

  return { errors, normalized: { name, email, age } }
}

