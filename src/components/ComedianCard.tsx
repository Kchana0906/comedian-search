import { Link } from 'react-router-dom'
import { type Comedian } from '../data/comedians'

type Props = {
  comedian: Comedian
}

function ComedianCard({ comedian }: Props) {
  return (
    <div>
      <Link to={`/comedian/${comedian.id}`}>
        <h2>{comedian.name}</h2>
      </Link>
      <p>{comedian.members.join(' | ')}</p>
      <p>
        {comedian.genres.map((genre) => `${genre.major}・${genre.minor}`).join('、')}
      </p>
    </div>
  )
}

export default ComedianCard
