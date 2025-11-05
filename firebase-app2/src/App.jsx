import {Routes,Route } from 'react-router-dom';
import Navbar from './Componentes/Navbar';


// Importa el Navbar y los componentes de tus páginas

// Ejemplo de componentes de página (debes crearlos)
import {Inicio} from './Paginas/Inicio';
import {Contacto} from './Paginas/Contacto';
import Post from './Paginas/Post';
import {Productos} from './Paginas/Productos';
import {Usuarios} from './Paginas/Usuarios';
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#000814] via-[#001d3d] to-[#003566] text-white">
      <Navbar /> 
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/posts" element={<Post />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/contacto" element={<Contacto />} />
          {/* Puedes añadir una ruta de 404 si lo deseas */}
        </Routes>
    </div>
  );
}

export default App;