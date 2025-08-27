import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { mockItems } from '../data/mockData';

const Materias = () => {
  const { user } = useContext(AuthContext);
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' o 'cards'
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estado para el formulario
  const [currentMateria, setCurrentMateria] = useState({
    id: null,
    nombre: '',
    codigo: '',
    descripcion: '',
    categoria: '',
    creditos: '',
    cupos: '',
    horas_semanales: '',
    prerrequisito: '',
    docente: ''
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

  // Filtrar materias por término de búsqueda
  const filteredMaterias = materias.filter(materia => {
    return (
      materia.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      materia.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      materia.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      materia.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
      materia.docente.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Manejadores del formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentMateria({
      ...currentMateria,
      [name]: value
    });
  };

  const resetForm = () => {
    setCurrentMateria({
      id: null,
      nombre: '',
      codigo: '',
      descripcion: '',
      categoria: '',
      creditos: '',
      cupos: '',
      horas_semanales: '',
      prerrequisito: '',
      docente: ''
    });
    setIsEditing(false);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      // Actualizar una materia existente
      const updatedMaterias = materias.map(materia => 
        materia.id === currentMateria.id ? currentMateria : materia
      );
      setMaterias(updatedMaterias);
    } else {
      // Crear una nueva materia
      const newMateria = {
        ...currentMateria,
        id: Date.now() // Generar un ID único (en producción esto lo haría el backend)
      };
      setMaterias([...materias, newMateria]);
    }
    
    resetForm();
  };

  const handleEdit = (materia) => {
    setCurrentMateria(materia);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    // En un entorno real, aquí harías una llamada DELETE a la API
    setMaterias(materias.filter(materia => materia.id !== id));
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
            <h2 className="fw-bold mb-1">Gestión de Materias</h2>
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
            {showForm ? 'Cerrar Formulario' : 'Nueva Materia'}
          </button>
        </div>
        
        {/* Barra de búsqueda y herramientas */}
        <div className="row mb-3 align-items-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Buscar materias..."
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
          <div className="col-md-6 text-md-end mt-3 mt-md-0">
            <div className="btn-group" role="group">
              <button 
                type="button" 
                className={`btn ${viewMode === 'table' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setViewMode('table')}
              >
                <i className="bi bi-table me-1"></i> Tabla
              </button>
              <button 
                type="button" 
                className={`btn ${viewMode === 'cards' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setViewMode('cards')}
              >
                <i className="bi bi-grid-3x3-gap me-1"></i> Tarjetas
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Formulario para crear/editar */}
      {showForm && (
        <div className="card shadow-sm mb-4 border-0">
          <div className="card-header bg-white">
            <h5 className="mb-0">{isEditing ? 'Editar Materia' : 'Nueva Materia'}</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      name="nombre"
                      placeholder="Nombre"
                      value={currentMateria.nombre}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="nombre">Nombre</label>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="codigo"
                      name="codigo"
                      placeholder="Código"
                      value={currentMateria.codigo}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="codigo">Código</label>
                  </div>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="form-floating">
                  <textarea
                    className="form-control"
                    style={{ height: '100px' }}
                    id="descripcion"
                    name="descripcion"
                    placeholder="Descripción"
                    value={currentMateria.descripcion}
                    onChange={handleInputChange}
                  ></textarea>
                  <label htmlFor="descripcion">Descripción</label>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="categoria"
                      name="categoria"
                      placeholder="Categoría"
                      value={currentMateria.categoria}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="categoria">Categoría</label>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="number"
                      className="form-control"
                      id="creditos"
                      name="creditos"
                      placeholder="Créditos"
                      value={currentMateria.creditos}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="creditos">Créditos</label>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="cupos"
                      name="cupos"
                      placeholder="Cupos"
                      value={currentMateria.cupos}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="cupos">Cupos</label>
                  </div>
                </div>
              </div>
              
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="horas_semanales"
                      name="horas_semanales"
                      placeholder="Horas Semanales"
                      value={currentMateria.horas_semanales}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="horas_semanales">Horas Semanales</label>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="prerrequisito"
                      name="prerrequisito"
                      placeholder="Prerrequisito"
                      value={currentMateria.prerrequisito}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="prerrequisito">Prerrequisito</label>
                  </div>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="form-floating">
                  <input
                    type="text"
                    className="form-control"
                    id="docente"
                    name="docente"
                    placeholder="Docente"
                    value={currentMateria.docente}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="docente">Docente</label>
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
      
      {/* Vista de tabla */}
      {viewMode === 'table' && (
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" className="py-3">ID</th>
                    <th scope="col" className="py-3">Código</th>
                    <th scope="col" className="py-3">Nombre</th>
                    <th scope="col" className="py-3">Descripción</th>
                    <th scope="col" className="py-3">Categoría</th>
                    <th scope="col" className="py-3">Créditos</th>
                    <th scope="col" className="py-3">Docente</th>
                    <th scope="col" className="py-3">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMaterias.length > 0 ? (
                    filteredMaterias.map(materia => (
                      <tr key={materia.id}>
                        <td>{materia.id}</td>
                        <td><span className="badge bg-light text-dark border">{materia.codigo}</span></td>
                        <td className="fw-medium">{materia.nombre}</td>
                        <td className="text-truncate" style={{ maxWidth: '200px' }}>{materia.descripcion}</td>
                        <td><span className="badge bg-light text-dark">{materia.categoria}</span></td>
                        <td>{materia.creditos}</td>
                        <td>{materia.docente}</td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button
                              className="btn btn-outline-primary"
                              onClick={() => handleEdit(materia)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button
                              className="btn btn-outline-danger"
                              onClick={() => handleDelete(materia.id)}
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
                            No hay materias disponibles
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
      )}
      
      {/* Vista de tarjetas */}
      {viewMode === 'cards' && (
        <div className="row g-4">
          {filteredMaterias.length > 0 ? (
            filteredMaterias.map(materia => (
              <div key={materia.id} className="col-sm-6 col-lg-4 col-xl-3">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
                    <span className="badge bg-primary rounded-pill">{materia.codigo}</span>
                    <span className="badge bg-light text-dark">{materia.categoria}</span>
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{materia.nombre}</h5>
                    <p className="card-text text-muted mb-4">{materia.descripcion}</p>
                    <div className="mt-auto">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-bold fs-5 text-primary">{materia.creditos} créditos</span>
                        <span className="badge bg-success">Cupos: {materia.cupos}</span>
                      </div>
                      <div className="mt-2">
                        <small className="text-muted">Docente: {materia.docente}</small>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer bg-white border-top-0">
                    <div className="d-grid gap-2">
                      <div className="btn-group">
                        <button
                          className="btn btn-outline-primary w-100"
                          onClick={() => handleEdit(materia)}
                        >
                          <i className="bi bi-pencil me-2"></i>
                          Editar
                        </button>
                        <button
                          className="btn btn-outline-danger w-100"
                          onClick={() => handleDelete(materia.id)}
                        >
                          <i className="bi bi-trash me-2"></i>
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              {searchTerm ? 
                <div>
                  <i className="bi bi-search fs-1 d-block mb-3 text-muted"></i>
                  <h5>No se encontraron resultados para "{searchTerm}"</h5>
                </div> 
                : 
                <div>
                  <i className="bi bi-inbox fs-1 d-block mb-3 text-muted"></i>
                  <h5>No hay materias disponibles</h5>
                </div>
              }
            </div>
          )}
        </div>
      )}
      
      {/* Resumen y estadísticas */}
      <div className="mt-4 row g-3">
        <div className="col-md-4">
          <div className="card bg-primary text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Total de Materias</h5>
                <small className="opacity-75">Oferta académica</small>
              </div>
              <div className="fs-2 fw-bold">{filteredMaterias.length}</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Total de Cupos</h5>
                <small className="opacity-75">Plazas disponibles</small>
              </div>
              <div className="fs-2 fw-bold">
                {filteredMaterias.reduce((sum, materia) => sum + parseInt(materia.cupos || 0), 0)}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-warning text-white border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center py-3">
              <div>
                <h5 className="mb-0">Créditos Totales</h5>
                <small className="opacity-75">Suma de créditos</small>
              </div>
              <div className="fs-2 fw-bold">
                {filteredMaterias.reduce((sum, materia) => sum + parseInt(materia.creditos || 0), 0)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Materias;
