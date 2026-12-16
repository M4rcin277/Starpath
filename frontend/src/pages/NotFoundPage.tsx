import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section>
      <h1>Nie ma takiej strony</h1>
      <Link to="/">Wróć do ekranu Dziś</Link>
    </section>
  )
}

export default NotFoundPage
