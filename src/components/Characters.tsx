import {useQuery} from "@tanstack/react-query";
import axios from "axios";
import {useState} from "react";

interface Character {
  id: number
    name: string
    status: string
    species: string
    gender : string
    originName: string
    locationName: string
    image: string
}

function Characters() {
 const [search, setSearch] = useState('')
const [status, setStatus] = useState('')
 const [selected, setSelected] = useState<Character | null>(null)

 const {data, isLoading, isError} = useQuery<Character[]>({
 queryKey: ['characters'],
 queryFn: () => axios.get('http://localhost:8080/api/characters').then(r => r.data)
})

 if (isLoading) return <p className="text-gray-500">Cargando personajes...</p>
 if (isError) return <p className="text-red-500">Error al cargar personajes</p>

const filtered = data?.filter((c:Character) => {
const matchName = c.name.toLowerCase().includes(search.toLowerCase())
const matchStatus = status ? c.status === status : true
return matchName && matchStatus

    }
)

 return (
 <div className="mb-10">
   <h2 className="text-2xl font-semibold mb-4">Personajes</h2>

  <div className="flex gap-4 mb-6">
     <input
          type="text"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-64"
        />
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Todos</option>
          <option value="Alive">Alive</option>
          <option value="Dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white rounded p-6 w-96">
            <img src={selected.image} alt={selected.name} className="w-full rounded mb-4"/>
            <h3 className="text-xl font-bold mb-2">{selected.name}</h3>
            <p>Status: {selected.status}</p>
            <p>Species: {selected.species}</p>
            <p>Gender: {selected.gender}</p>
            <p>Origin: {selected.originName}</p>
            <p>Location: {selected.locationName}</p>
            <button
              onClick={() => setSelected(null)}
              className="mt-4 bg-gray-200 px-4 py-2 rounded w-full"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered?.map((c: Character) => (
          <div
            key={c.id}
            onClick={() => setSelected(c)}
            className="border border-gray-200 rounded p-3 cursor-pointer hover:shadow-md"
          >
            <img src={c.image} alt={c.name} className="w-full rounded mb-2"/>
            <p className="font-semibold">{c.name}</p>
            <p className="text-sm text-gray-500">{c.status} - {c.species}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Characters



