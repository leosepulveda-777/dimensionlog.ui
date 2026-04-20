import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Characters from './components/Characters'
import Episodes from './components/Episodes'
import Locations from './components/Locations'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-white p-8">
        <h1 className="text-3xl font-bold text-center mb-8">DimensionLog</h1>
        <Characters />
        <Episodes />
        <Locations />
      </div>
    </QueryClientProvider>
  )
}

export default App