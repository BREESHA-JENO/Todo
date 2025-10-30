import React from 'react'

export default function Dashboard({
  tasks, 
  editing, 
  form, 
  onChange, 
  addTask, 
  updateTask, 
  startEdit, 
  cancelEdit, 
  deleteTask, 
  logout 
}) {
  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      <button className="logout-btn" onClick={logout}>Logout</button>
      <section className="section">
        <h3>{editing ? 'Edit Task' : 'Add Task'}</h3>
        <form className="task-form" onSubmit={editing ? updateTask : addTask}>
          <div className="form-group">
            <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
          </div>
          <div className="form-group">
            <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} />
          </div>
          {editing && (
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={form.status || 'pending'} onChange={onChange}>
                <option value="pending">pending</option>
                <option value="in-progress">in-progress</option>
                <option value="done">done</option>
              </select>
            </div>
          )}
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>
      </section>
      <section className="section">
        <h3>Your Tasks</h3>
        {tasks.length === 0 && <p className="no-tasks">No tasks yet.</p>}
        <ul className="task-list">
          {tasks.map((t) => (
            <li key={t._id} className="task-item">
              <div>
                <span className="task-title">{t.title}</span>
                <span className={`status-badge status-${t.status}`}>{t.status}</span>
              </div>
              {t.description && <p className="task-description">{t.description}</p>}
              <div className="task-actions">
                <button onClick={() => startEdit(t)}>Edit</button>
                <button className="danger" onClick={() => deleteTask(t._id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
