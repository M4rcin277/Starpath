import { Link, useParams } from 'react-router'

function GoalPage() {
  // Reads :goalId from the URL, e.g. /goals/7 -> "7"
  const { goalId } = useParams()

  return (
    <section>
      <Link to="/goals">← Cele</Link>
      <h1>Cel #{goalId}</h1>
      <p>Tu będą kroki celu i postęp.</p>
    </section>
  )
}

export default GoalPage
