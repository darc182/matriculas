import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { mockOrders, mockClients, mockItems } from '../data/mockData';

const Inscripciones = () => {
  const { user } = useContext(AuthContext);
  const [inscripciones, setInscripciones] = useState([]);
  const [estudiantes, setEstudiantes] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estado para el formulario
  const [currentInscripcion, setCurrentInscripcion] = useState({
    id: null,
    codigo: '',
    descripcion: '',
    id_cliente: '',
    id_item: '',
    fecha: '',
    estado: 'Pendiente'
  });
  
  // Estado para el modo de edición
  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  // Cargar datos al montar el componente
  useEffect(() => {
    // En un entorno real, aquí harías llamadas a la API
    // Por ahora, simulamos con datos mock
    const fetchData = async () => {
      try {
        // Simular una llamada a la API con un retardo
        setTimeout(() => {
          setInscripciones(mockOrders);
          setEstudiantes(mockClients);
          setMaterias(mockItems);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Error al cargar los datos');
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Filtrar inscripciones por término de búsqueda
  const filteredInscripciones = inscripciones.filter(inscripcion => {
    const estudiante = estudiantes.find(e => e.id === parseInt(inscripcion.id_cliente));
    const materia = materias.find(m => m.id === parseInt(inscripcion.id_item));
    
    return (
      inscripcion.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inscripcion.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inscripcion.estado.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (estudiante && `${estudiante.nombre} ${estudiante.apellido}`.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (materia && materia.nombre.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  // Manejadores del formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentInscripcion({
      ...currentInscripcion,
      [name]: value
    });
  };

  const resetForm = () => {
    setCurrentInscripcion({
      id: null,
      codigo: '',
      descripcion: '',
      id_cliente: '',
      id_item: '',
      fecha: '',
      estado: 'Pendiente'
    });
    setIsEditing(false);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const today = new Date().toISOString().split('T')[0];
    const inscripcionWithDate = {
      ...currentInscripcion,
      fecha: currentInscripcion.fecha || today
    };
    
    if (isEditing) {
      // Actualizar una inscripción existente
      const updatedInscripciones = inscripciones.map(inscripcion => 
        inscripcion.id === inscripcionWithDate.id ? inscripcionWithDate : inscripcion
      );
      setInscripciones(updatedInscripciones);
    } else {
      // Crear una nueva inscripción
      const newInscripcion = {
        ...inscripcionWithDate,
        id: Date.now() // Generar un ID único (en producción esto lo haría el backend)
      };
      setInscripciones([...inscripciones, newInscripcion]);
    }
    
    resetForm();
  };

  const handleEdit = (inscripcion) => {
    setCurrentInscripcion(inscripcion);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    // En un entorno real, aquí harías una llamada DELETE a la API
    setInscripciones(inscripciones.filter(inscripcion => inscripcion.id !== id));
  };

  // Helper para obtener el nombre del estudiante
  const getEstudianteName = (estudianteId) => {
    const estudiante = estudiantes.find(e => e.id === parseInt(estudianteId));
    return estudiante ? `${estudiante.nombre} ${estudiante.apellido}` : 'No disponible';
  };

  // Helper para obtener el nombre de la materia
  const getMateriaNombre = (materiaId) => {
    const materia = materias.find(m => m.id === parseInt(materiaId));
    return materia ? materia.nombre : 'No disponible';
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
            <h2 className="fw-bold mb-1">Gestión de Inscripciones</h2>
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
            {showForm ? 'Cerrar Formulario' : 'Nueva Inscripción'}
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
                placeholder="Buscar inscripciones..."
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
            <h5 className="mb-0">{isEditing ? 'Editar Inscripción' : 'Nueva Inscripción'}</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="codigo"
                      name="codigo"
                      value={currentInscripcion.codigo}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="codigo">Código</label>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="date"
                      className="form-control"
                      id="fecha"
                      name="fecha"
                      value={currentInscripcion.fecha}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="fecha">Fecha</label>
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <select
                      className="form-select"
                      id="id_cliente"
                      name="id_cliente"
                      value={currentInscripcion.id_cliente}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Seleccionar Estudiante</option>
                      {estudiantes.map(estudiante => (
                        <option key={estudiante.id} value={estudiante.id}>
                          {estudiante.nombre} {estudiante.apellido} - {estudiante.cedula}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="id_cliente">Estudiante</label>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <select
                      className="form-select"
                      id="id_item"
                      name="id_item"
                      value={currentInscripcion.id_item}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Seleccionar Materia</option>
                      {materias.map(materia => (
                        <option key={materia.id} value={materia.id}>
                          {materia.nombre} - {materia.codigo}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="id_item">Materia</label>
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-8 mb-3">
                  <div className="form-floating">
                    <textarea
                      className="form-control"
                      style={{ height: '100px' }}
                      id="descripcion"
                      name="descripcion"
                      value={currentInscripcion.descripcion}
                      onChange={handleInputChange}
                    ></textarea>
                    <label htmlFor="descripcion">Descripción</label>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <select
                      className="form-select"
                      id="estado"
                      name="estado"
                      value={currentInscripcion.estado}
                      onChange={handleInputChange}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En revisión">En revisión</option>
                      <option value="Aprobada">Aprobada</option>
                      <option value="Rechazada">Rechazada</option>
                    </select>
                    <label htmlFor="estado">Estado</label>
                  </div>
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
      
      {/* Tabla de inscripciones */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="py-3">ID</th>
                  <th scope="col" className="py-3">Código</th>
                  <th scope="col" className="py-3">Estudiante</th>
                  <th scope="col" className="py-3">Materia</th>
                  <th scope="col" className="py-3">Fecha</th>
                  <th scope="col" className="py-3">Estado</th>
                  <th scope="col" className="py-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredInscripciones.length > 0 ? (
                  filteredInscripciones.map(inscripcion => (
                    <tr key={inscripcion.id}>
                      <td>{inscripcion.id}</td>
                      <td><span className="badge bg-light text-dark border">{inscripcion.codigo}</span></td>
                      <td>{getEstudianteName(inscripcion.id_cliente)}</td>
                      <td>{getMateriaNombre(inscripcion.id_item)}</td>
                      <td>{inscripcion.fecha}</td>
                      <td>
                        <span className={`badge ${
                          inscripcion.estado === 'Aprobada' ? 'bg-success' : 
                          inscripcion.estado === 'Pendiente' ? 'bg-warning' :
                          inscripcion.estado === 'Rechazada' ? 'bg-danger' : 'bg-info'
                        }`}>
                          {inscripcion.estado}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => handleEdit(inscripcion)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDelete(inscripcion.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      {searchTerm ? 
                        <div>
                          <i className="bi bi-search fs-4 d-block mb-2"></i>
                          No se encontraron resultados para "{searchTerm}"
                        </div> 
                        : 
                        <div>
                          <i className="bi bi-inbox fs-4 d-block mb-2"></i>
                          No hay inscripciones disponibles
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
                <h5 className="mb-0">Total de Inscripciones</h5>
                <small className="opacity-75">Registros totales</small>
              </div>
              <div className="fs-2 fw-bold">{filteredInscripciones.length}</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Inscripciones Aprobadas</h5>
                <small className="opacity-75">Proceso completado</small>
              </div>
              <div className="fs-2 fw-bold">
                {filteredInscripciones.filter(i => i.estado === 'Aprobada').length}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-warning text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Inscripciones Pendientes</h5>
                <small className="opacity-75">En proceso de revisión</small>
              </div>
              <div className="fs-2 fw-bold">
                {filteredInscripciones.filter(i => i.estado === 'Pendiente' || i.estado === 'En revisión').length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inscripciones;
