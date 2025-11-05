import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuAbierto(!menuAbierto);

  const enlaces = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: "Usuarios", ruta: "/usuarios" },
    { nombre: "Posts", ruta: "/posts" },
    { nombre: "Productos", ruta: "/productos" },
    { nombre: "Contacto", ruta: "/contacto" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-gradient-to-r from-[#0a0f1e] via-[#0f172a] to-[#111b3a] shadow-lg fixed w-full top-0 left-0 z-50 border-b border-blue-900/40 backdrop-blur-md">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl font-bold text-blue-400 hover:text-blue-500 transition-all duration-300"
          >
            Mi Aplicación
          </Link>

          {/* Botón hamburguesa para móviles */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white text-2xl focus:outline-none"
          >
            {menuAbierto ? <FaTimes /> : <FaBars />}
          </button>

          {/* Enlaces de navegación */}
          <ul
            className={`flex flex-col md:flex-row md:space-x-8 absolute md:static bg-[#0f172a] md:bg-transparent left-0 w-full md:w-auto top-16 md:top-auto transition-all duration-300 ease-in-out ${
              menuAbierto
                ? "opacity-100 visible"
                : "opacity-0 invisible md:opacity-100 md:visible"
            }`}
          >
            {enlaces.map((link) => {
              const activo = location.pathname === link.ruta;
              return (
                <li key={link.nombre} className="text-center md:text-left">
                  <Link
                    to={link.ruta}
                    onClick={() => setMenuAbierto(false)}
                    className={`block px-4 py-3 text-lg font-medium transition-all duration-300 relative
                      ${
                        activo
                          ? "text-blue-400 after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-6 after:h-[2px] after:bg-blue-400"
                          : "text-gray-300 hover:text-blue-300"
                      }`}
                  >
                    {link.nombre}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* ESPACIO PARA QUE NO SE TAPE EL CONTENIDO */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;
