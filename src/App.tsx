import { RouterProvider } from 'react-router/dom'
import { Toaster } from '@/components/ui/sonner'
import { router } from '@/router'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="bottom-center" offset={32} />
    </>
  )
}

export default App
