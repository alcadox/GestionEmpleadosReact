import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const AgregarUsuario = () => {

    // Estado para almacenar los datos del nuevo usuario
    // usuario: estado que contiene los datos del usuario a agregar
    // establecerUsuario: función para actualizar el estado del usuario
    const [usuario, establecerUsuario] = useState({
        name: "",
        email: "",
        password: "",
    });


    const navigate = useNavigate();

    // Función para manejar los cambios en los campos del formulario
    // e: evento del cambio en el input
    const manejarCambio = (e) => {
        // estadoPrevio: estado previo del usuario
        // ...estadoPrevio: copia todos los campos previos del usuario
        // [e.target.name]: actualiza el campo específico basado en el nombre del input
        establecerUsuario((estadoPrevio) => (
            { ...estadoPrevio, [e.target.name]: e.target.value }
        ));
    };

    // Función para manejar el envío del formulario
    const manejarEnvio = async (e) => {
        // Prevenir el comportamiento por defecto del formulario
        // que recarga la página porque al enviar un formulario
        // el navegador intenta enviar los datos y recargar
        // la página
        e.preventDefault();

        try {
            const respuesta = await axios.post("http://localhost:3001/registrarUsuario", usuario);
            // Navegar de vuelta a la lista de usuarios después de agregar
            if (respuesta.data === "empty"){
                alert("Por favor completa todos los campos.");
            } else if (respuesta.data === "invalid"){
                alert("Por favor ingresa un correo electrónico válido.");
            } else navigate("/");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container py-5">

            {/* Header */}
            <div className="text-center mb-5">
                <h2 className="fw-bold mb-1">Agregar Nuevo Usuario</h2>
                <small className="text-muted">Completa los campos para añadir un usuario</small>
            </div>

            {/* Card con formulario */}
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-lg rounded-4 border-0">
                        <div className="card-body p-4">

                            <form>

                                {/* Nombre */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Nombre:</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={usuario.name}
                                        onChange={manejarCambio}
                                        className="form-control form-control-lg"
                                        placeholder="Ingresa el nombre completo"
                                    />
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Email:</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={usuario.email}
                                        onChange={manejarCambio}
                                        className="form-control form-control-lg"
                                        placeholder="Ingresa el correo electrónico"
                                    />
                                </div>

                                {/* Contraseña */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">Contraseña:</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={usuario.password}
                                        onChange={manejarCambio}
                                        className="form-control form-control-lg"
                                        placeholder="Ingresa la contraseña"
                                    />
                                </div>

                                {/* Botones */}
                                <div className="d-flex justify-content-between align-items-center">
                                    <button
                                        onClick={manejarEnvio}
                                        className="btn btn-primary btn-lg shadow"
                                    >
                                        Agregar Usuario
                                    </button>
                                    <Link to="/" className="btn btn-outline-secondary btn-lg">
                                        Ver todos los usuarios
                                    </Link>
                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            </div>

            {/* Footer decorado */}
            <div className="mt-5 pt-4 border-top text-center">
                <p className="mb-1 fw-semibold text-secondary">
                    React CRUD
                </p>
                <p className="mb-0 text-muted small">
                    Axios · MySQL · Bootstrap · React
                </p>
            </div>

        </div>
    );
};

export default AgregarUsuario;
