import React, { useState } from 'react'
import api from '../Service/api'
import { useNavigate } from 'react-router-dom'
import Signup from '../Pages/Signup'

function validate(form) {
  if (!form.name.trim()) {
    return 'Name is required';
  }
  if (!form.email.trim()) {
    return 'Email is required';
  }
  // Simple regex for email validation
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

export default function SignupLogic() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault();
    // Validate before attempting signup
    const validationError = validate(form);
    if (validationError) {
      setErr(validationError);
      return;
    }
    setErr('');
    try {
      await api.post('/users/signup', form)
      alert('Signup successful. Please login.')
      nav('/login')
    } catch (error) {
      setErr(error?.response?.data?.message || 'Error')
    }
  }

  return (
    <Signup
      form={form}
      err={err}
      onChange={onChange}
      onSubmit={onSubmit}
    />
  )
}
