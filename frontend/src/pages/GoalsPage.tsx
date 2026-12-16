import { Link } from 'react-router'

function GoalsPage() {
  return (
    <section>
      <h1>Cele</h1>
      <p>Tu będzie lista celów i formularz nowego celu.</p>
      {/* Temporary link to check the detail route */}
      <Link to="/goals/1">Przykładowy cel</Link>
    </section>
  )
}

export default GoalsPage
