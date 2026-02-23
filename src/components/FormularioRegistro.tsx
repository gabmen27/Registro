import React from 'react';
import { useRegistroUsuario } from '../hooks/useRegistroUsuario';
import { Input } from './Input';

export const FormularioRegistro = () => {
    const { usuario, manejarCambio, registrarUsuario } = useRegistroUsuario();

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 p-6">
            <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md w-full border border-emerald-100">
                <div className="text-center mb-8">
                    <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">🛒</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Crear Cuenta</h2>
                    <p className="text-gray-500 text-sm">Únete a nuestra comunidad de compras</p>
                </div>

                <form onSubmit={registrarUsuario}>
                    <Input 
                        label="Nombre de Usuario"
                        nombre="username"
                        value={usuario.username}
                        onChage={(e: React.ChangeEvent<HTMLInputElement>) => manejarCambio('username', e.target.value)}
                    />

                    <Input 
                        label="Correo Electrónico"
                        nombre="email"
                        value={usuario.email}
                        onChage={(e: React.ChangeEvent<HTMLInputElement>) => manejarCambio('email', e.target.value)}
                    />

                    <Input 
                        label="Contraseña"
                        nombre="password"
                        type="password" // Esto oculta los puntos
                        value={usuario.password}
                        onChage={(e: React.ChangeEvent<HTMLInputElement>) => manejarCambio('password', e.target.value)}
                    />

                    <button 
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl mt-4 transition-colors shadow-lg shadow-emerald-200"
                    >
                        Registrarme
                    </button>
                </form>
            </div>
        </div>
    );
};