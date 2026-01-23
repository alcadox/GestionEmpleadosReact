import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const TodosUsuarios = () => {
    // Estado para almacenar los usuarios
    // usuarios: estado que contiene la lista de usuarios
    // establecerUsuarios: función para actualizar el estado de usuarios
    const [usuarios, establecerUsuarios] = useState([]);

    // Obtener los usuarios al cargar el componente
    // se ejecuta al inicio una sola vez
    useEffect(() => {
        const obtenerUsuarios = async () => {
            try {
                const respuesta = await axios.get("http://localhost:3001/todosUsuarios");
                establecerUsuarios(respuesta.data);
            } catch (error) {
                console.log(error);
            }
        };
        obtenerUsuarios();
    }, []);

    // Función para manejar la eliminación de un usuario
    const manejarEliminacion = async (id) => {
        try {
            await axios.delete(`http://localhost:3001/eliminarUsuario/${id}`);
            // Actualizar la lista de usuarios en el estado después de la eliminación
            establecerUsuarios(usuarios.filter(u => u.id !== id));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container py-5">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                <h2 className="fw-bold mb-0">Gestión de Usuarios</h2>
                <small className="text-muted">Panel administrativo · By alcadox</small>
                </div>
                <Link to="/agregarUsuario" className="btn btn-primary btn-lg shadow">
                + Agregar Usuario
                </Link>
            </div>

            {/* Card */}
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-4">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                    <thead className="table-dark">
                        <tr>
                        <th>#</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th className="text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.length > 0 ? (
                        usuarios.map((usuario, index) => (
                            <tr key={usuario.id}>
                            <td className="fw-bold">{index + 1}</td>
                            <td>{usuario.name}</td>
                            <td>
                                <span className="badge bg-light text-dark">
                                {usuario.email}
                                </span>
                            </td>
                            <td className="text-center">
                                <button
                                onClick={() => manejarEliminacion(usuario.id)}
                                className="btn btn-outline-danger btn-sm px-3"
                                >
                                Eliminar
                                </button>
                            </td>
                            </tr>
                        ))
                        ) : (
                        <tr>
                            <td colSpan="5" className="text-center text-muted py-4">
                            No hay usuarios registrados
                            </td>
                        </tr>
                        )}
                    </tbody>
                    </table>
                </div>
                </div>
            </div>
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

export default TodosUsuarios;