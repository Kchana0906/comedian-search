import './App.css'
import { sampleComedian } from './data/comedians.ts'

function App() {
  return (
    <main>
      <h1>Comedian Search</h1>
      <p>{sampleComedian.name}</p>
    </main>
  )
}

export default App