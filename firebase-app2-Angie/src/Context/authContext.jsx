import { createContext, useContext, useEffect, useState } from "react";
import { Auth, googleProvider } from "../lib/firebase";
import{
    onAuthStateChanged,
    signOut,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
} from "firebase/auth";

//1. Crear el contexto
const AuthContext = createContext();

//2. Hook personalizado para usar el contexto
export const useAuth = () => {
    const context = useContext(AuthContext);
    if(!context) {
        throw new Error("useAuth debe estar dentro de un AuthProvider");
    }
    return context;
}

//3. Componente proveedor del contexto
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);     // Usuario actual
  const [loading, setLoading] = useState(true); // Para saber si Firebase está verificando la sesión

  // Escuchamos cambios de sesión (login, logout, recarga de página, etc.)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, (firebaseUser) => {
      setUser(firebaseUser || null);
      setLoading(false);
    });

    // Importante: limpiar el listener
    return () => unsubscribe();
  }, []);

  // --- Funciones de ayuda (para usar en los componentes) ---

  // Registro con email/contraseña
  const register = (email, password) =>
    createUserWithEmailAndPassword(Auth, email, password);

  // Login con email/contraseña
  const login = (email, password) =>
    signInWithEmailAndPassword(Auth, email, password);

  // Login con Google
  const loginWithGoogle = () => signInWithPopup(Auth, googleProvider);

  // Enviar correo de reset de contraseña
  const resetPassword = (email) => sendPasswordResetEmail(Auth, email);

  // Cerrar sesión
  const logout = () => signOut(Auth);

  const value = {
    user,
    loading,
    register,
    login,
    loginWithGoogle,
    resetPassword,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Mientras Firebase verifica sesión, puedes mostrar un loader */}
      {loading ? (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <p className="text-gray-600 font-medium">Cargando sesión...</p>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

