import React, { useState } from 'react'
import api from '../Service/api'
import { useNavigate } from 'react-router-dom'
import Login from '../Pages/Login'

function validate(form) {
  if (!form.email.trim()) {
    return 'Email is required';
  }
  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    return 'Invalid email format';
  }
  if (!form.password) {
    return 'Password is required';
  }
  if (form.password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  return null; // all good!
}

export default function LoginLogic() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    const validationError = validate(form);
    if (validationError) {
      setErr(validationError);
      return;
    }
    setErr('')
    try {
      const res = await api.post('/users/login', form)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      nav('/dashboard')
    } catch (error) {
      setErr(error?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <Login
      form={form}
      err={err}
      onChange={onChange}
      onSubmit={onSubmit}
    />
  )
}
