import { useParams, Link } from 'react-router-dom'

function TaskDetail({ tasks }) {
  const { id } = useParams()
  const task = tasks.find(t => t.id === Number(id))

  if (!task) {
    return (
      <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
        <h2>Tâche introuvable</h2>
        <Link to="/">← Retour au Dashboard</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <Link to="/">← Retour au Dashboard</Link>
      <h1>{task.titre}</h1>
      <p><strong>Description :</strong> {task.description}</p>
      <p><strong>Statut :</strong> {task.statut}</p>
      <p><strong>ID :</strong> {task.id}</p>
    </div>
  )
}

export default TaskDetail