import { type Comedian } from '../data/comedians'

type Props = {
  comedian: Comedian
}

function ComedianCard({ comedian }: Props) {
  return (
    <div>
      <h2>{comedian.name}</h2>
      <p>{comedian.members.join(' | ')}</p>
      <p>
        {comedian.genres.map((genre) => `${genre.major}・${genre.minor}`).join('、')}
      </p>
    </div>
  )
}

export default ComedianCard
