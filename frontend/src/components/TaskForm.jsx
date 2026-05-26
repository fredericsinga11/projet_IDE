import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [titre, setTitre] = useState('')
  const [description, setDescription] = useState('')
  const [statut, setStatut] = useState('A faire')

  function handleSubmit(e) {
    e.preventDefault()
    if (!titre.trim()) return

    const nouvelleTache = {
      id: Date.now(),
      titre,
      description,
      statut,
    }

    onAddTask(nouvelleTache)
    setTitre('')
    setDescription('')
    setStatut('A faire')
  }

  return (
    <div style={{ border: '1px solid #aaa', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem' }}>
      <h2>Ajouter une tâche</h2>
      <div onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>Titre :</label><br />
          <input
            type="text"
            value={titre}
            onChange={e => setTitre(e.target.value)}
            style={{ width: '100%', padding: '0.4rem' }}
          />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>Description :</label><br />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: '100%', padding: '0.4rem' }}
          />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>Statut :</label><br />
          <select value={statut} onChange={e => setStatut(e.target.value)}>
            <option>A faire</option>
            <option>En cours</option>
            <option>Termine</option>
          </select>
        </div>
        <button onClick={handleSubmit}>Ajouter</button>
      </div>
    </div>
  )
}

export default TaskForm