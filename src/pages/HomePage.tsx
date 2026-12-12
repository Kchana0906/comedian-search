import { comedians } from '../data/comedians'
import ComedianCard from '../components/ComedianCard'

function HomePage() {
  return (
    <main>
      <h1>芸人一覧</h1>
      {comedians.map((item) => (
        <ComedianCard key={item.id} comedian={item} />
      ))}
    </main>
  )
}

export default HomePage
