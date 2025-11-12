import React, { useEffect, useState } from 'react'

const API_BASE = 'http://localhost:8000/api'

export default function App(){
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=> { fetchUsers() }, [])

  async function fetchUsers(){
    setLoading(true)
    try{
      const res = await fetch(`${API_BASE}/users`)
      if(!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setUsers(data)
    }catch(e){
      setError(e.message)
    }finally{ setLoading(false) }
  }

  async function handleAdd(e){
    e.preventDefault()
    if(!name.trim() || !email.trim()) return
    const payload = { name: name.trim(), email: email.trim() }
    try{
      const res = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if(!res.ok) throw new Error('Add failed')
      const user = await res.json()
      setUsers(prev => [...prev, user])
      setName(''); setEmail('')
    }catch(e){
      setError(e.message)
    }
  }

  async function handleDelete(id){
    if(!confirm('Delete user?')) return
    try{
      const res = await fetch(`${API_BASE}/users/${id}`, { method: 'DELETE' })
      if(!res.ok) throw new Error('Delete failed')
      setUsers(prev => prev.filter(u => u.id !== id))
    }catch(e){
      setError(e.message)
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif', maxWidth: 800, margin: '0 auto' }}>
      <h1>Users</h1>
      <form onSubmit={handleAdd} style={{ marginBottom: 12 }}>
        <input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} style={{ marginLeft: 8 }} />
        <button style={{ marginLeft: 8 }} type='submit'>Add</button>
      </form>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      {loading ? <div>Loading...</div> : (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.length === 0 && <tr><td colSpan="4">No users</td></tr>}
            {users.map(u=> (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><button onClick={()=>handleDelete(u.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
