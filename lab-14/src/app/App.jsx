import { createBrowserRouter, RouterProvider } from 'react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { routes } from './routes.js'
import { createQueryClient } from './queryClient.js'
import ServerPanel from './ServerPanel.jsx'

const router = createBrowserRouter(routes)
const queryClient = createQueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ServerPanel />
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}
