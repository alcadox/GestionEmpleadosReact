import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';

const EditarUsuario = () => {

    // Obtener el ID del usuario desde los parámetros de la URL
    const {id} = useParams();

    // Estado para almacenar los datos del usuario a editar
    const [usuario, establecerUsuario] = useState({
        name: "",
        email: "",
        password: "",
    });

    // Estado para mostrar mensajes de error o validación
    const [mensaje, establecerMensaje] = useState("");

    const navegador = useNavigate();

    // Función para manejar los cambios en los campos del formulario
    const manejarCambio = (e) => {
        // estadoPrevio: estado previo del usuario
        // ...estadoPrevio: copia todos los campos previos del usuario
        // [e.target.name]: actualiza el campo específico basado en el nombre del input
        establecerUsuario((estadoPrevio) => (
            { ...estadoPrevio, [e.target.name]: e.target.value }
        ));
    };

    // Obtener los detalles del usuario al cargar el componente
    useEffect(() => {
        axios.get("http://localhost:3001/detallesUsuario/"+id)
        .then(res => {
            // Establecer los datos del usuario en el estado
            establecerUsuario(res.data[0]);
        })
        .catch(err => console.log(err))
    }, [id]);

    // Función para manejar el envío del formulario de edición
    const manejarEnvio = async (e) => {
        e.preventDefault();

        try {
            const respuesta = await axios.put(`http://localhost:3001/actualizarUsuario/${id}`, usuario);
            
            // Manejo de respuestas del backend
            if (respuesta.data === "empty"){
                establecerMensaje("Por favor completa todos los campos.");
            } else if (respuesta.data === "invalid"){
                establecerMensaje("Por favor ingresa un correo electrónico válido.");
            } else {
                // Navegar de vuelta a la lista de usuarios después de editar
                navegador("/");
            }
            
        } catch (error) {
            console.log(error);
            establecerMensaje("Ocurrió un error. Revisa la consola.");
        }
    };

    return (
        <div className="container py-5">

            {/* Header */}
            <div className="text-center mb-5">
                <h2 className="fw-bold mb-1">Editar Usuario</h2>
                <small className="text-muted">Modifica los datos del usuario</small>
            </div>

            {/* Card con formulario */}
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-lg rounded-4 border-0">
                        <div className="card-body p-4">

                            {/* Mensaje de error */}
                            {mensaje && (
                                <div className="alert alert-danger text-center">
                                    {mensaje}
                                </div>
                            )}

                            <form>
                                {/* ID */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">ID:</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={id}
                                        disabled
                                    />
                                </div>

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
                                        Guardar Cambios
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

export default EditarUsuario;
