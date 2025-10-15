import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import PecasGerais from './pages/PecasGerais.jsx'
import PecasFormulario from './pages/PecasFormulario.jsx'
import Visualizacao from './pages/Visualizacao.jsx'
import LoginPage from './pages/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ModeloVisualizacao from './pages/ModeloVisualizacao.jsx'
import Registrar from './pages/Registrar.jsx'

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />
  },
  {
    path: "/register",
    element: <Registrar />
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            index: true,
            element: <PecasGerais />,
          },
          {
            path: "pecas/nova", 
            element: <PecasFormulario />,
          },
          {
            path: "pecas/editar/:id",
            element: <PecasFormulario />,
          },
          {
            path: "visualizacao",
            element: <Visualizacao />,
          },
          {
            path: "visualizacao/modelo",
            element: <ModeloVisualizacao />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
