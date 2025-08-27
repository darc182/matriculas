import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { mockClients } from '../data/mockData';

const Estudiantes = () => {
  const { user } = useContext(AuthContext);
  const [estudiantes, setEstudiantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estado para el formulario
  const [currentEstudiante, setCurrentEstudiante] = useState({
    id: null,
    nombre: '',
    apellido: '',
    cedula: '',
    email: '',
    telefono: '',
    ciudad: '',
    direccion: '',
    carrera: ''
  });
  
  // Estado para el modo de edición
  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  // Cargar datos al montar el componente
  useEffect(() => {
    // En un entorno real, aquí harías una llamada a la API
    // Por ahora, simulamos con datos mock
    const fetchData = async () => {
      try {
        // Simular una llamada a la API con un retardo
        setTimeout(() => {
          setEstudiantes(mockClients);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Error al cargar los datos');
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Filtrar estudiantes por término de búsqueda
  const filteredEstudiantes = estudiantes.filter(estudiante => {
    return (
      estudiante.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estudiante.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estudiante.cedula.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estudiante.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estudiante.carrera?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      estudiante.ciudad.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Manejadores del formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentEstudiante({
      ...currentEstudiante,
      [name]: value
    });
  };

  const resetForm = () => {
    setCurrentEstudiante({
      id: null,
      nombre: '',
      apellido: '',
      cedula: '',
      email: '',
      telefono: '',
      ciudad: '',
      direccion: '',
      carrera: ''
    });
    setIsEditing(false);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      // Actualizar un estudiante existente
      const updatedEstudiantes = estudiantes.map(estudiante => 
        estudiante.id === currentEstudiante.id ? currentEstudiante : estudiante
      );
      setEstudiantes(updatedEstudiantes);
    } else {
      // Crear un nuevo estudiante
      const newEstudiante = {
        ...currentEstudiante,
        id: Date.now() // Generar un ID único (en producción esto lo haría el backend)
      };
      setEstudiantes([...estudiantes, newEstudiante]);
    }
    
    resetForm();
  };

  const handleEdit = (estudiante) => {
    setCurrentEstudiante(estudiante);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    // En un entorno real, aquí harías una llamada DELETE a la API
    setEstudiantes(estudiantes.filter(estudiante => estudiante.id !== id));
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          <div>{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 py-4">
      <div className="bg-light rounded-3 p-4 mb-4 shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="fw-bold mb-1">Gestión de Estudiantes</h2>
            <p className="text-muted mb-0">
              <i className="bi bi-person-circle me-1"></i>
              Bienvenido, {user.nombre} {user.apellido}
            </p>
          </div>
          <button
            className="btn btn-primary d-flex align-items-center"
            onClick={() => { setShowForm(!showForm); setIsEditing(false); }}
          >
            <i className={`bi ${showForm ? 'bi-dash-circle' : 'bi-plus-circle'} me-2`}></i>
            {showForm ? 'Cerrar Formulario' : 'Nuevo Estudiante'}
          </button>
        </div>
        
        {/* Barra de búsqueda */}
        <div className="row mb-3 align-items-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Buscar estudiantes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="btn btn-outline-secondary" 
                  type="button"
                  onClick={() => setSearchTerm('')}
                >
                  <i className="bi bi-x"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Formulario para crear/editar */}
      {showForm && (
        <div className="card shadow-sm mb-4 border-0">
          <div className="card-header bg-white">
            <h5 className="mb-0">{isEditing ? 'Editar Estudiante' : 'Nuevo Estudiante'}</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      name="nombre"
                      value={currentEstudiante.nombre}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="nombre">Nombre</label>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="apellido"
                      name="apellido"
                      value={currentEstudiante.apellido}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="apellido">Apellido</label>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="cedula"
                      name="cedula"
                      value={currentEstudiante.cedula}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="cedula">Cédula/Identificación</label>
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={currentEstudiante.email}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="email">Email</label>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="telefono"
                      name="telefono"
                      value={currentEstudiante.telefono}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="telefono">Teléfono</label>
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="ciudad"
                      name="ciudad"
                      value={currentEstudiante.ciudad}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="ciudad">Ciudad</label>
                  </div>
                </div>
                <div className="col-md-8 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="direccion"
                      name="direccion"
                      value={currentEstudiante.direccion}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="direccion">Dirección</label>
                  </div>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="form-floating">
                  <input
                    type="text"
                    className="form-control"
                    id="carrera"
                    name="carrera"
                    value={currentEstudiante.carrera}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="carrera">Carrera</label>
                </div>
              </div>
              
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary d-flex align-items-center">
                  <i className={`bi ${isEditing ? 'bi-check-circle' : 'bi-save'} me-2`}></i>
                  {isEditing ? 'Actualizar' : 'Guardar'}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary d-flex align-items-center"
                    onClick={resetForm}
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Tabla de estudiantes */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="py-3">ID</th>
                  <th scope="col" className="py-3">Cédula</th>
                  <th scope="col" className="py-3">Nombre</th>
                  <th scope="col" className="py-3">Apellido</th>
                  <th scope="col" className="py-3">Email</th>
                  <th scope="col" className="py-3">Teléfono</th>
                  <th scope="col" className="py-3">Carrera</th>
                  <th scope="col" className="py-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredEstudiantes.length > 0 ? (
                  filteredEstudiantes.map(estudiante => (
                    <tr key={estudiante.id}>
                      <td>{estudiante.id}</td>
                      <td>{estudiante.cedula}</td>
                      <td>{estudiante.nombre}</td>
                      <td>{estudiante.apellido}</td>
                      <td>{estudiante.email}</td>
                      <td>{estudiante.telefono}</td>
                      <td>{estudiante.carrera}</td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => handleEdit(estudiante)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDelete(estudiante.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-4">
                      {searchTerm ? 
                        <div>
                          <i className="bi bi-search fs-4 d-block mb-2"></i>
                          No se encontraron resultados para "{searchTerm}"
                        </div> 
                        : 
                        <div>
                          <i className="bi bi-inbox fs-4 d-block mb-2"></i>
                          No hay estudiantes disponibles
                        </div>
                      }
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Resumen y estadísticas */}
      <div className="mt-4 row g-3">
        <div className="col-md-4">
          <div className="card bg-primary text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Total de Estudiantes</h5>
                <small className="opacity-75">Registrados en el sistema</small>
              </div>
              <div className="fs-2 fw-bold">{filteredEstudiantes.length}</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Estudiantes Activos</h5>
                <small className="opacity-75">Actualmente matriculados</small>
              </div>
              <div className="fs-2 fw-bold">
                {filteredEstudiantes.length}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-info text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Carreras</h5>
                <small className="opacity-75">Diferentes programas</small>
              </div>
              <div className="fs-2 fw-bold">
                {new Set(filteredEstudiantes.map(e => e.carrera)).size}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Estudiantes;
