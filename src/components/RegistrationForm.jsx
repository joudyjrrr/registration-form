import { useState } from 'react'
import './RegistrationForm.css'

const emptyForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function getErrors(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'الاسم مطلوب'
  }

  if (!values.email.trim()) {
    errors.email = 'البريد الإلكتروني مطلوب'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'صيغة البريد الإلكتروني غير صحيحة'
  }

  if (!values.password) {
    errors.password = 'كلمة المرور مطلوبة'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'تأكيد كلمة المرور مطلوب'
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'كلمة المرور غير متطابقة'
  }

  return errors
}

function RegistrationForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    const updated = { ...form, [name]: value }
    setForm(updated)

    if (touched[name]) {
      setErrors(getErrors(updated))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(getErrors(form))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = getErrors(form)
    setErrors(validationErrors)
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    })

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setForm(emptyForm)
    setErrors({})
    setTouched({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>تم التسجيل بنجاح</h2>
        <p>
          مرحبًا <strong>{form.name}</strong>، تم إنشاء حسابك على البريد{' '}
          <strong>{form.email}</strong>
        </p>
        <button type="button" className="btn-secondary" onClick={handleReset}>
          تسجيل حساب جديد
        </button>
      </div>
    )
  }

  return (
    <form className="reg-form" onSubmit={handleSubmit} noValidate>
      <div className={`field ${errors.name && touched.name ? 'field--error' : ''}`}>
        <label htmlFor="name">الاسم</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="أدخل اسمك الكامل"
          autoComplete="name"
        />
        {errors.name && touched.name && (
          <span className="field-error">{errors.name}</span>
        )}
      </div>

      <div className={`field ${errors.email && touched.email ? 'field--error' : ''}`}>
        <label htmlFor="email">البريد الإلكتروني</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="example@email.com"
          autoComplete="email"
          dir="ltr"
        />
        {errors.email && touched.email && (
          <span className="field-error">{errors.email}</span>
        )}
      </div>

      <div className={`field ${errors.password && touched.password ? 'field--error' : ''}`}>
        <label htmlFor="password">كلمة المرور</label>
        <div className="password-wrap">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="أدخل كلمة المرور"
            autoComplete="new-password"
            dir="ltr"
          />
          <button
            type="button"
            className="toggle-pass"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          >
            {showPassword ? 'إخفاء' : 'إظهار'}
          </button>
        </div>
        {errors.password && touched.password && (
          <span className="field-error">{errors.password}</span>
        )}
      </div>

      <div
        className={`field ${errors.confirmPassword && touched.confirmPassword ? 'field--error' : ''}`}
      >
        <label htmlFor="confirmPassword">تأكيد كلمة المرور</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type={showPassword ? 'text' : 'password'}
          value={form.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="أعد إدخال كلمة المرور"
          autoComplete="new-password"
          dir="ltr"
        />
        {errors.confirmPassword && touched.confirmPassword && (
          <span className="field-error">{errors.confirmPassword}</span>
        )}
      </div>

      <button type="submit" className="btn-submit">
        إنشاء الحساب
      </button>
    </form>
  )
}

export default RegistrationForm
