import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import EditorPage from './builder/EditorPage'
import PreviewPage from './builder/PreviewPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/editor" replace />,
  },
  {
    path: '/editor',
    element: <EditorPage />,
  },
  {
    path: '/preview',
    element: <PreviewPage />,
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
