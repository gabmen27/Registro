import { useState } from "react";
import Swal from "sweetalert2";
import type { UsuarioRegistro, CamposRegistro } from "../interfaces/Registro";

export const useRegistroUsuario = () => {
    const [usuario, setUsuario] = useState<UsuarioRegistro>({
        username: "",
        email: "",
        password: "",
    });

    const manejarCambio = (nombre: CamposRegistro, valor: string) => {
        setUsuario((prev) => ({
            ...prev,
            [nombre]: valor
        }));
    };

    const registrarUsuario = (e: React.FormEvent) => {
        e.preventDefault();

        // Validaciones de seguridad
        if (usuario.username.length < 3) {
            Swal.fire("Error", "El nombre de usuario debe tener al menos 3 caracteres", "error");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(usuario.email)) {
            Swal.fire("Email Inválido", "Por favor ingresa un correo real", "error");
            return;
        }

        if (usuario.password.length < 6) {
            Swal.fire("Contraseña Débil", "La contraseña debe tener al menos 6 caracteres", "warning");
            return;
        }

        // Éxito
        Swal.fire({
            title: "¡Registro exitoso!",
            text: `¡Bienvenido a la plataforma, ${usuario.username}!`,
            icon: "success",
            confirmButtonColor: "#10b981"
        });

        setUsuario({ username: "", email: "", password: "" });
    };

    return { usuario, manejarCambio, registrarUsuario };
};