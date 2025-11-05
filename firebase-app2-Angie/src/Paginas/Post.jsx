
import { useState, useEffect } from 'react'
import { db } from '../lib/firebase';
import { 
  collection, 
  onSnapshot, 
  query, 
  addDoc,
  deleteDoc, // <-- Importamos la función para eliminar
  doc,
  updateDoc // <-- Importamos la función para referenciar un documento
} from 'firebase/firestore'

// Importamos el ícono de React Icons
import { FaEdit, FaSave, FaTrash, FaTrashAlt } from 'react-icons/fa'; 

function Post() {
  //variable para guardar los post 
  const [post, setPost] = useState([])
  const [texto, setTexto] = useState("")

  //Variables para manejar la actualizacion
  const [editId, setEditId] = useState(null); //Id del mensaje que se edita
  const [editText, setEditText] = useState(""); //Text del input mientras edita

  useEffect(() => {
    //Crear consulta
    const consulta = query(collection(db, "post"));

    //Escuchamos los cambios en tiempo real
    const unsubscribe = onSnapshot(consulta, (snapshot) => {
      const docs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPost(docs)
    })
    return () => unsubscribe()
  }, [])

  //--- Agregar Post ---
  const agregarPost = async()=>{
    if (texto.trim() === "") return; // Evitar posts vacíos

    await addDoc(collection(db,"post"),{
      mensaje:texto,
      createAt: new Date(), //fecha actual
    })

    setTexto("")//Limpiar input
  }

  //--- Eliminar Post ---
  const eliminarPost = async (id) => {
    // 1. Obtener la referencia al documento
    const postRef = doc(db, "post", id);
    
    // 2. Eliminar el documento
    await deleteDoc(postRef);
    
    // No es necesario actualizar el estado `post` manualmente porque `onSnapshot` se encarga de eso.
    console.log("Post eliminado con ID:", id);
  }

  //Entrar al modo edicion
  const comenzarEdicion=(m)=>{
    setEditId(m.id);
    setEditText(m.mensaje ?? ""); //??: Lo que tenga o vacio
  }

  //Guardar Edicion
  const guardarEdicion = async()=>{
    const id=editId;
    if (!id) return;
    const ref = doc(db, "post", id)
    await updateDoc(ref,{
      mensaje:editText,
    })
    setEditId(null);
    setEditText("");
  }

  //Fucnionalidad de teclado, enter y esc
  const onEditKeyDown=(e)=>{
    if (e.key === "Enter") guardarEdicion();
    if (e.key === "Escape"){
      setEditId(null);
      setEditText("");
    }
  }
  return (
      <div className="max-w-xl mx-auto bg-gray-900 p-8 rounded-xl shadow-2xl border border-purple-800">
        <h1 className="text-4xl font-extrabold text-purple-800 mb-6 border-b-2 border-purple-700 pb-2 text-center tracking-wide">
          Post
        </h1>

        {/* --- Sección de Agregar Post --- */}
        <div className="flex mb-8 space-x-3 items-center">
          <input
            className='flex-grow border-2 border-purple-800 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200 ease-in-out placeholder-gray-400'
            type="text"
            placeholder='Escribe tu mensaje...'
            value={texto}
            onChange={(e)=>setTexto(e.target.value)}
          />
          <button
            className={`px-6 py-3 rounded-lg font-semibold shadow-lg transform transition-all duration-300 ease-in-out 
              ${
                texto.trim() 
                  ? 'bg-purple-700 text-white hover:bg-purple-600 active:scale-95 active:shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400' 
                  : 'bg-gray-600 text-gray-300 cursor-not-allowed'
              }`
            }
            onClick={agregarPost}
            disabled={!texto.trim()} 
          >
            Guardar
          </button>
        </div>
        
        {/* --- Lista de Posts --- */}
        <h2 className="text-2xl font-bold text-purple-700 mb-4 border-b border-purple-800 pb-2">
          Publicaciones anteriores ({post.length})
        </h2>
        
        {post.length === 0 ? (
          <p className="text-gray-400 italic p-4 bg-gray-800 rounded-lg border border-purple-900">
            Aún no hay publicaciones. ¡Sé el primero en escribir algo!
          </p>
        ) : (
          <ul className="space-y-3">
            {post.map((m) => {
              const enEdicion = editId === m.id;
              return (
                <li
                  key={m.id}
                  className="p-3 bg-gray-200 rounded-md shadow-sm border border-gray-300 flex items-start justify-between gap-3"
                >
                  {/* Columna izquierda: contenido o editor */}
                  <div className="flex-1">
                    {enEdicion ? (
                      <>
                        <input
                          autoFocus
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyDown={onEditKeyDown}
                          className="w-full p-2 border border-gray-300 rounded-md outline-blue-600 mb-1 text-black"
                          placeholder="Editar mensaje..."
                        />
                        <div className="text-xs text-gray-600">
                          (Enter = guardar, Esc = cancelar)
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-gray-900 font-medium break-words">
                          {m.mensaje}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Columna derecha: acciones */}
                  <div className="flex items-center gap-1">
                    {enEdicion ? (
                      // 💾 Guardar (solo aparece mientras edito)
                      <button
                        onClick={guardarEdicion}
                        className="text-green-700 hover:text-green-900 p-2"
                        title="Guardar cambios"
                      >
                        <FaSave size={20}/>
                      </button>
                    ) : (
                      // ✏️ Editar (solo aparece cuando NO estoy editando)
                      <button
                        onClick={() => comenzarEdicion(m)}
                        className="text-blue-700 hover:text-blue-900 p-2"
                        title="Editar mensaje"
                      >
                        <FaEdit size={20}/>
                      </button>
                    )}

                    {/* 🗑️ Borrar (siempre visible) */}
                    <button
                      onClick={() => eliminarPost(m.id)}
                      className="text-red-600 hover:text-red-800 p-2"
                      title="Eliminar mensaje"
                    >
                      <FaTrash size={20}/>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
  )
}

export default Post