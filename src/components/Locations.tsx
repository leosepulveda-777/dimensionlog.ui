
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

interface Location {
  id: number
  name: string
  type: string
  dimension: string
}

function Locations() {

  const { data, isLoading, isError } = useQuery<Location[]>({
    queryKey: ['locations'],
    queryFn: () => axios.get('http://localhost:8080/api/locations').then(r => r.data)
  })

  if (isLoading) return <p>Cargando...</p>
  if (isError) return <p>Error</p>

  return (
    <div>
      <h2>Locaciones</h2>
      <ul>
        {data?.map((l) => (
          <li key={l.id}>
            {l.name} - {l.type} ({l.dimension})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Locations