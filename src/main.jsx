import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import 'leaflet/dist/leaflet.css'
import App from './App.jsx'
import Charts from './Charts.jsx';
import Contact from './Contact.jsx';
import Produtos from './pages/produtos/Produtos.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:<App/> ,
  },
  {
    path: "/charts",
    element:<Charts/> ,
  },
  {
    path: "/contato",
    element:<Contact/> ,
  },
  {
    path: "/produtos",
    element:<Produtos/> ,
  },
]);

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />,
)
