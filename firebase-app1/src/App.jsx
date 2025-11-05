import { useState,useEffect } from 'react'
import { db } from './lib/firebase'
import { collection,onSnapshot } from 'firebase/firestore'
import './App.css'

function App() {
  //useState: Para definir variables con estados
  //colecction: referencia de la coleccion
  //onSnapshot: Para la conexion inmediata, conseguir los datos sin async

  const [posts,setPosts]=useState([])

  useEffect(()=>{
    const colRef =  collection(db,"post"); //Referencia a la coleccion post, no son los datos
    //Conseguir los datos con actualizacion automatica
    const unsubscribe = onSnapshot(colRef,(snapshot) =>{
      const docs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(docs);
    });
    return() => unsubscribe();
  },[])
  return (
    <>
      <div>
        Post
      </div>
      <ul>
        {posts.map((post)=>(
          <li key={post.id}>{post.mensaje}
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
