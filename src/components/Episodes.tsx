
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

interface Episode {
  id: number
  name: string
  airDate: string
  episode: string
}

function Episodes() {
  const { data, isLoading, isError } = useQuery<Episode[]>({
    queryKey: ['episodes'],
    queryFn: () => axios.get('http://localhost:8080/api/episodes').then(r => r.data)
  })

  if (isLoading) return <p className="text-gray-500">Cargando episodios...</p>
  if (isError) return <p className="text-red-500">Error al cargar episodios</p>

  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold mb-4">Episodios</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {data?.map((e: Episode) => (
          <div key={e.id} className="border border-gray-200 rounded p-3">
            <p className="font-semibold">{e.name}</p>
            <p className="text-sm text-gray-500">{e.episode}</p>
            <p className="text-sm text-gray-500">{e.airDate}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Episodes