import { useState } from "react";
import { useAuth } from "../Context/authContext";

export default function Registro() {
    // Cargar Auth
    const { register, loginWithGoogle } = useAuth();

    // Estados para el formulario
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Crea usuario con email y contraseña
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await register(email, password); // Llama a createUserWithEmailAndPassword
            // Aquí podrías redirigir al dashboard o limpiar el formulario
        } catch (error) {
            console.error(error);
            // Usamos el mensaje de error original si no es de Firebase (ej. campos vacíos)
            setError(traducirError(error.code) || error.message); 
        } 
    }

    // Login con Google
    const handleGoogle = async () => {
        setError("");
        try {
            await loginWithGoogle(); // Llama a signInWithPopup
            // Redirección o manejo post-login
        } catch (error) {
            console.error(error);
            // El error de Google también puede ser de Firebase, así que intentamos traducirlo
            setError(traducirError(error.code) || "Error al iniciar sesión con Google.");
        }
    }

    // Función para traducir errores de Firebase
    const traducirError = (code) => {
        switch(code) {
            case "auth/email-already-in-use":
                return "El correo ya está en uso. Intenta iniciar sesión.";
            case "auth/invalid-email":
                return "El formato del correo electrónico no es válido.";
            case "auth/operation-not-allowed":
                return "Operación no permitida. Contacta al administrador.";
            case "auth/weak-password":
                return "La contraseña es muy débil (mínimo 6 caracteres).";
            case "auth/popup-closed-by-user":
                return "Ventana de Google cerrada. Intenta de nuevo.";
            default:
                // Retorna null o un valor falsy si no hay traducción específica
                return null; 
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
            <div className="w-full max-w-md bg-white shadow-2xl rounded-xl p-8 border border-gray-100">
                <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
                    Iniciar Sesión
                </h1>

                {error && (
                    <p className="mb-4 text-sm text-red-700 bg-red-100 border border-red-300 rounded-lg p-3 font-medium">
                        ⚠️ {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-700">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition duration-150"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tucorreo@ejemplo.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-700">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition duration-150"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Mínimo 6 caracteres"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition duration-300 ease-in-out transform hover:scale-[1.01]"
                    >
                        Crear Cuenta
                    </button>
                </form>

                <div className="mt-6 space-y-4">
                    <div className="relative flex items-center">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="flex-shrink mx-4 text-gray-500 text-sm">o</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>
                    
                    <button
                        type="button"
                        onClick={handleGoogle}
                        className="w-full flex items-center justify-center border border-gray-400 hover:bg-gray-50 text-gray-700 font-medium py-2.5 rounded-lg transition duration-300 text-base shadow-sm hover:shadow-md"
                    >
                        {/* Puedes añadir un ícono de Google aquí, por ejemplo:  */}
                        Continuar con Google
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-gray-500">
                    ¿Ya tienes una cuenta? <a href="#" className="font-semibold text-blue-600 hover:text-blue-700 transition">Inicia sesión</a>
                </p>
            </div>
        </div>
    )
}