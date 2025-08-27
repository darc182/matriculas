import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container-fluid p-0">
      <div className="py-5" style={{ 
        background: 'linear-gradient(135deg, #4B0082, #9370DB)',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
              <h1 className="display-3 fw-bold text-white mb-4">Sistema de Matrículas</h1>
              <p className="lead text-white mb-4">
                Una plataforma educativa integral que permite gestionar matrículas, estudiantes y materias 
                de manera eficiente. Optimice sus procesos académicos con nuestra solución.
              </p>
              <Link to="/login" className="btn btn-light btn-lg px-5 py-3 rounded-pill">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Iniciar Sesión
              </Link>
            </div>
            <div className="col-lg-6 d-flex justify-content-center">
              <div className="card border-0 shadow-lg rounded-4" style={{ maxWidth: '450px' }}>
                <div className="card-body p-5">
                  <div className="text-center mb-4">
                    <div className="bg-primary text-white rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-mortarboard-fill" style={{ fontSize: '2rem' }}></i>
                    </div>
                    <h3 className="fw-bold">Características principales</h3>
                  </div>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-book text-primary"></i>
                      </div>
                      <span>Gestión completa de materias</span>
                    </li>
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-people text-primary"></i>
                      </div>
                      <span>Administración de estudiantes</span>
                    </li>
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-clipboard-check text-primary"></i>
                      </div>
                      <span>Control de inscripciones</span>
                    </li>
                    <li className="list-group-item border-0 py-3 d-flex align-items-center">
                      <div className="bg-light rounded-circle p-2 me-3">
                        <i className="bi bi-graph-up text-primary"></i>
                      </div>
                      <span>Reportes académicos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body text-center p-4">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-speedometer2 text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4>Eficiencia</h4>
                <p className="text-muted">Optimice sus procesos académicos y aumente la productividad con nuestro sistema.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body text-center p-4">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-shield-check text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4>Seguridad</h4>
                <p className="text-muted">Los datos académicos están protegidos con los más altos estándares de seguridad.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body text-center p-4">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-laptop text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4>Accesibilidad</h4>
                <p className="text-muted">Acceda al sistema académico desde cualquier dispositivo en cualquier momento.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
