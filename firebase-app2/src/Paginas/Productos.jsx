import { useState, useRef } from "react";
import { Storage } from "../lib/firebase";
import { ref, getDownloadURL, uploadBytes } from "firebase/storage";
import { FaSpinner, FaPlus, FaBoxOpen, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

export function Productos() {
  const [imagen, setImagen] = useState(null);
  const [productos, setProductos] = useState([]);
  const [subiendo, setSubiendo] = useState(false);
  const [editando, setEditando] = useState(null); // guarda índice del producto en edición
  const [mostrarModal, setMostrarModal] = useState(false);
  const [productoAEliminar, setProductoAEliminar] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    categoria: "lapiceros",
    stock: "",
  });

  const fileInputRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Crear o editar producto
  const crearOEditarProducto = async () => {
    const { nombre, categoria, stock } = formData;

    if (!nombre || !categoria || !stock) {
      alert("Por favor completa todos los campos.");
      return;
    }

    setSubiendo(true);

    try {
      let urlDescarga = null;

      // Si hay nueva imagen, se sube
      if (imagen) {
        const imagenRef = ref(Storage, `productos/${imagen.name}`);
        await uploadBytes(imagenRef, imagen);
        urlDescarga = await getDownloadURL(imagenRef);
      }

      if (editando !== null) {
        // Modo edición
        setProductos((prev) =>
          prev.map((prod, i) =>
            i === editando
              ? {
                  ...prod,
                  nombre,
                  categoria,
                  stock,
                  imagenUrl: urlDescarga || prod.imagenUrl,
                }
              : prod
          )
        );
        setEditando(null);
      } else {
        // Modo creación
        if (!imagen) {
          alert("Debes seleccionar una imagen para crear el producto.");
          setSubiendo(false);
          return;
        }

        const nuevoProducto = {
          nombre,
          categoria,
          stock,
          imagenUrl: urlDescarga,
        };
        setProductos((prev) => [...prev, nuevoProducto]);
      }

      // Limpiar formulario
      setFormData({ nombre: "", categoria: "lapiceros", stock: "" });
      setImagen(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Error al subir la imagen:", error);
    } finally {
      setSubiendo(false);
    }
  };

  // Editar producto (carga en el formulario)
  const handleEditar = (index) => {
    const prod = productos[index];
    setFormData({
      nombre: prod.nombre,
      categoria: prod.categoria,
      stock: prod.stock,
    });
    setImagen(null);
    setEditando(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Mostrar modal para confirmar eliminación
  const confirmarEliminar = (index) => {
    setProductoAEliminar(index);
    setMostrarModal(true);
  };

  // Eliminar producto
  const eliminarProducto = () => {
    setProductos((prev) => prev.filter((_, i) => i !== productoAEliminar));
    setProductoAEliminar(null);
    setMostrarModal(false);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white flex flex-col md:flex-row gap-10 p-10">
      {/* Formulario */}
      <div className="bg-gray-900/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full md:w-1/3 border border-blue-800 h-fit self-start">
        <h1 className="text-3xl font-bold mb-6 text-blue-400 text-center">
          {editando !== null ? "Editar producto" : "Crear producto"}
        </h1>

        <label className="block mb-2 font-semibold text-blue-300">Nombre</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Nombre del producto"
          className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-700 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block mb-2 font-semibold text-blue-300">Categoría</label>
        <select
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-700 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="lapiceros">Lapiceros</option>
          <option value="utiles">Útiles</option>
          <option value="muebles">Muebles</option>
        </select>

        <label className="block mb-2 font-semibold text-blue-300">Stock</label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          placeholder="Cantidad disponible"
          className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-700 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block mb-2 font-semibold text-blue-300">Imagen</label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => setImagen(e.target.files[0])}
          className="w-full text-sm mb-6 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
        />

        <button
          onClick={crearOEditarProducto}
          disabled={subiendo}
          className={`w-full flex items-center justify-center gap-2 p-3 rounded-md font-semibold transition-all duration-200 ${
            subiendo
              ? "bg-blue-800 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.03]"
          }`}
        >
          {subiendo ? (
            <>
              <FaSpinner className="animate-spin text-white text-lg" />
              Subiendo...
            </>
          ) : editando !== null ? (
            <>
              <FaSave />
              Guardar cambios
            </>
          ) : (
            <>
              <FaPlus />
              Crear producto
            </>
          )}
        </button>
      </div>

      {/* Catálogo */}
      <div className="w-full md:w-2/3 min-h-[400px] flex flex-col">
        <h2 className="text-2xl font-bold text-blue-300 mb-4">Catálogo</h2>

        {productos.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 bg-gray-900/60 border border-blue-900 rounded-2xl p-10 text-gray-400">
            <FaBoxOpen className="text-5xl mb-3 text-blue-500" />
            <p>Aún no hay productos en el catálogo.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map((prod, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-blue-800 hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02]"
              >
                <img
                  src={prod.imagenUrl}
                  alt={prod.nombre}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex flex-col gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-blue-400">
                      {prod.nombre}
                    </h2>
                    <p className="text-gray-300 mt-1 capitalize">
                      Categoría:{" "}
                      <span className="text-blue-200">{prod.categoria}</span>
                    </p>
                    <p className="text-gray-300">Stock: {prod.stock}</p>
                  </div>

                  {/* Botones */}
                  <div className="flex justify-between mt-3">
                    <button
                      onClick={() => handleEditar(index)}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md transition-all duration-200 hover:scale-[1.05]"
                    >
                      <FaEdit />
                      <span className="hidden sm:inline">Editar</span>
                    </button>

                    <button
                      onClick={() => confirmarEliminar(index)}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md transition-all duration-200 hover:scale-[1.05]"
                    >
                      <FaTrash />
                      <span className="hidden sm:inline">Eliminar</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de confirmación */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-blue-700 rounded-2xl p-8 text-center max-w-sm w-full shadow-lg">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">
              Confirmar eliminación
            </h3>
            <p className="text-gray-300 mb-6">
              ¿Seguro que deseas eliminar este producto?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={eliminarProducto}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-semibold transition-all duration-200"
              >
                <FaTrash /> Eliminar
              </button>
              <button
                onClick={() => setMostrarModal(false)}
                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 px-4 py-2 rounded-md font-semibold transition-all duration-200"
              >
                <FaTimes /> Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
