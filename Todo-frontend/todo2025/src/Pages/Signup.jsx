import React from 'react'
import { Link } from 'react-router-dom'

export default function Signup({ form, err, onChange, onSubmit }) {
  return (
    <div className="auth-page-wrapper">
      <div className="form-container">
        <h2>Signup</h2>
        {err && <p className="error">{err}</p>}
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={form.name} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={onChange} required />
          </div>
          <button type="submit">Signup</button>
        </form>
        <p style={{ marginTop: 16 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#007bff', textDecoration: 'underline' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
