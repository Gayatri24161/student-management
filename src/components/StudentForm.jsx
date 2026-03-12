import { useMemo, useState } from 'react'
import { validateStudent } from '../utils/validators'

const empty = { name: '', email: '', age: '' }

export default function StudentForm({ initialValues, submitLabel = 'Save', onSubmit, onCancel }) {
  const initial = useMemo(() => {
    if (!initialValues) return empty
    return {
      name: initialValues.name ?? '',
      email: initialValues.email ?? '',
      age: initialValues.age ?? '',
    }
  }, [initialValues])

  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState({})

  const { errors } = validateStudent(values)
  const hasErrors = Object.keys(errors).length > 0

  const onChange = (field) => (e) => {
    const next = e.target.value
    setValues((v) => ({ ...v, [field]: next }))
  }

  const markTouched = (field) => () => setTouched((t) => ({ ...t, [field]: true }))

  const submit = (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, age: true })
    const { errors: finalErrors, normalized } = validateStudent(values)
    if (Object.keys(finalErrors).length > 0) return
    onSubmit?.(normalized)
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="grid2">
        <label className="field">
          <div className="label">Name</div>
          <input
            value={values.name}
            onChange={onChange('name')}
            onBlur={markTouched('name')}
            placeholder="e.g. Jane Doe"
            autoComplete="name"
          />
          {touched.name && errors.name ? <div className="error">{errors.name}</div> : null}
        </label>

        <label className="field">
          <div className="label">Email</div>
          <input
            value={values.email}
            onChange={onChange('email')}
            onBlur={markTouched('email')}
            placeholder="e.g. jane@example.com"
            autoComplete="email"
            inputMode="email"
          />
          {touched.email && errors.email ? <div className="error">{errors.email}</div> : null}
        </label>
      </div>

      <label className="field">
        <div className="label">Age</div>
        <input
          value={values.age}
          onChange={onChange('age')}
          onBlur={markTouched('age')}
          placeholder="e.g. 21"
          inputMode="numeric"
        />
        {touched.age && errors.age ? <div className="error">{errors.age}</div> : null}
      </label>

      <div className="rowEnd">
        <button className="btn btnGhost" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btnPrimary" type="submit" disabled={hasErrors}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

