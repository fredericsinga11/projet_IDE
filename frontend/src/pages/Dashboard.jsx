import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'

function Dashboard({ tasks, setTasks }) {
  function handleAddTask(nouvelleTache) {
    setTasks([...tasks, nouvelleTache])
  }

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>TaskFlow — Dashboard</h1>
      <TaskForm onAddTask={handleAddTask} />
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  )
}

export default Dashboard