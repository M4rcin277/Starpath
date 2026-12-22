import { Link, useParams } from 'react-router'

function GoalPage() {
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
