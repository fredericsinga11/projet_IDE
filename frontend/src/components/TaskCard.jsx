import { Link } from 'react-router-dom'

function TaskCard({ task }) {
  return (
    <Link to={`/task/${task.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', margin: '0.5rem 0', cursor: 'pointer' }}>
        <h3>{task.titre}</h3>
        <p>{task.description}</p>
        <span style={{ fontWeight: 'bold' }}>Statut : {task.statut}</span>
      </div>
    </Link>
  )
}

export default TaskCard