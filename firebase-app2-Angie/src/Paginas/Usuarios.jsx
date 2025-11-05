import { useState, useEffect } from "react";
import { db } from "../lib/firebase";
import { onSnapshot, query, collection, addDoc } from "firebase/firestore";
import { FaUserPlus, FaUsers, FaSpinner } from "react-icons/fa";

export function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [formUsuario, setFormUsuario] = useState({
    nombre: "",
    correo: "",
  });
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    const consulta = query(collection(db, "usuario"));
    const unsubscribe = onSnapshot(consulta, (snapshot) => {
      const docs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsuarios(docs);
    });
    return () => unsubscribe();
  }, []);

  const guardarUsuario = async () => {
    if (!formUsuario.nombre || !formUsuario.correo) {
      alert("Por favor completa todos los campos.");
      return;
    }

    try {
      setGuardando(true);
      await addDoc(collection(db, "usuario"), {
        nombre: formUsuario.nombre,
        correo: formUsuario.correo,
      });

      // Limpiar campos
      setFormUsuario({ nombre: "", correo: "" });
    } catch (error) {
      console.error("Error al guardar usuario:", error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white flex flex-col md:flex-row gap-10 p-10">
      {/* Formulario */}
      <div className="bg-gray-900/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full md:w-1/3 border border-blue-800 h-fit self-start">
        <h1 className="text-3xl font-bold mb-6 text-blue-400 text-center">
          Registrar Usuario
        </h1>

        <label className="block mb-2 font-semibold text-blue-300">Nombre</label>
        <input
          type="text"
          placeholder="Ingresa nombre"
          value={formUsuario.nombre}
          onChange={(e) =>
            setFormUsuario({ ...formUsuario, nombre: e.target.value })
          }
          className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-700 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block mb-2 font-semibold text-blue-300">Correo</label>
        <input
          type="email"
          placeholder="Ingresa correo"
          value={formUsuario.correo}
          onChange={(e) =>
            setFormUsuario({ ...formUsuario, correo: e.target.value })
          }
          className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-700 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="button"
          onClick={guardarUsuario}
          disabled={guardando}
          className={`w-full flex items-center justify-center gap-2 p-3 rounded-md font-semibold transition-all duration-200 ${
            guardando
              ? "bg-blue-800 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.03]"
          }`}
        >
          {guardando ? (
            <>
              <FaSpinner className="animate-spin text-white text-lg" />
              Guardando...
            </>
          ) : (
            <>
              <FaUserPlus />
              Agregar Usuario
            </>
          )}
        </button>
      </div>

      {/* Lista de usuarios */}
      <div className="w-full md:w-2/3 min-h-[400px] flex flex-col">
        <h2 className="text-2xl font-bold text-blue-300 mb-4 flex items-center gap-2">
          <FaUsers className="text-blue-400" /> Lista de Usuarios
        </h2>

        {usuarios.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 bg-gray-900/60 border border-blue-900 rounded-2xl p-10 text-gray-400">
            <FaUsers className="text-5xl mb-3 text-blue-500" />
            <p>No hay usuarios registrados aún.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {usuarios.map((u, index) => (
              <div
                key={u.id || index}
                className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-blue-800 p-5 hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02]"
              >
                <h2 className="text-xl font-bold text-blue-400">
                  {u.nombre}
                </h2>
                <p className="text-gray-300 mt-2 break-all">{u.correo}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
