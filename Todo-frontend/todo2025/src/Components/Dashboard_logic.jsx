import React, { useEffect, useState } from 'react'
import api from '../Service/api'
import { useNavigate } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'   // adjust import if your folder uses lowercase

export default function DashboardLogic() {
  useEffect(() => {
    window.history.pushState(null, document.title, window.location.href);
    const blockBack = () => {
      window.history.pushState(null, document.title, window.location.href);
    };
    window.addEventListener('popstate', blockBack);

    return () => {
      window.removeEventListener('popstate', blockBack);
    };
  }, []);
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '' })
  const [editing, setEditing] = useState(null)
  const nav = useNavigate()

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks')
      setTasks(res.data)
    } catch (err) {
      console.error(err)
      if (err?.response?.status === 401) logout()
    }
  }

  useEffect(() => { fetchTasks() }, [])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    nav('/login')
  }

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const addTask = async (e) => {
    e.preventDefault()
    try {
      await api.post('/tasks', form)
      setForm({ title: '', description: '' })
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const startEdit = (task) => {
    setEditing(task)
    setForm({ title: task.title, description: task.description || '', status: task.status })
  }

  const cancelEdit = () => {
    setEditing(null)
    setForm({ title: '', description: '' })
  }

  const updateTask = async (e) => {
    e.preventDefault()
    try {
      await api.patch(`/tasks/${editing._id}`, form)
      setEditing(null)
      setForm({ title: '', description: '' })
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const deleteTask = async (id) => {
    if (!window.confirm('Delete task?')) return
    try {
      await api.delete(`/tasks/${id}`)
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <Dashboard
      tasks={tasks}
      editing={editing}
      form={form}
      onChange={onChange}
      addTask={addTask}
      updateTask={updateTask}
      startEdit={startEdit}
      cancelEdit={cancelEdit}
      deleteTask={deleteTask}
      logout={logout}
    />
  )
}
