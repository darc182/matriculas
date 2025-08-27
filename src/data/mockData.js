// Datos simulados para usar mientras no hay backend

// Estudiantes mock
export const mockClients = [
  {
    id: 1,
    cedula: '0923456789',
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan.perez@example.com',
    telefono: '0991234567',
    ciudad: 'Guayaquil',
    direccion: 'Av. Principal 123',
    carrera: 'Ingeniería en Sistemas'
  },
  {
    id: 2,
    cedula: '1703456789',
    nombre: 'María',
    apellido: 'López',
    email: 'maria.lopez@example.com',
    telefono: '0997654321',
    ciudad: 'Quito',
    direccion: 'Calle Secundaria 456',
    carrera: 'Administración de Empresas'
  },
  {
    id: 3,
    cedula: '0102345678',
    nombre: 'Carlos',
    apellido: 'González',
    email: 'carlos.gonzalez@example.com',
    telefono: '0993456789',
    ciudad: 'Cuenca',
    direccion: 'Av. Central 789',
    carrera: 'Medicina'
  }
];

// Materias mock
export const mockItems = [
  {
    id: 1,
    codigo: 'MAT-001',
    nombre: 'Matemáticas Básicas',
    descripcion: 'Curso introductorio de matemáticas para todas las carreras',
    categoria: 'Ciencias Básicas',
    creditos: '4',
    cupos: '35',
    horas_semanales: '6',
    prerrequisito: 'Ninguno',
    docente: 'Dr. Juan Martínez'
  },
  {
    id: 2,
    codigo: 'FIS-001',
    nombre: 'Física I',
    descripcion: 'Principios fundamentales de la física clásica',
    categoria: 'Ciencias Básicas',
    creditos: '4',
    cupos: '30',
    horas_semanales: '6',
    prerrequisito: 'Matemáticas Básicas',
    docente: 'Dra. Ana Rivera'
  },
  {
    id: 3,
    codigo: 'PROG-001',
    nombre: 'Programación I',
    descripcion: 'Introducción a la programación y algoritmos',
    categoria: 'Informática',
    creditos: '5',
    cupos: '25',
    horas_semanales: '8',
    prerrequisito: 'Ninguno',
    docente: 'Ing. Pedro Sánchez'
  }
];

// Inscripciones mock
export const mockOrders = [
  {
    id: 1,
    codigo: 'INS-001',
    descripcion: 'Inscripción primer semestre',
    id_cliente: 1,
    id_item: 1,
    fecha: '2025-09-10',
    estado: 'Aprobada'
  },
  {
    id: 2,
    codigo: 'INS-002',
    descripcion: 'Inscripción en materia electiva',
    id_cliente: 2,
    id_item: 3,
    fecha: '2025-09-15',
    estado: 'Pendiente'
  },
  {
    id: 3,
    codigo: 'INS-003',
    descripcion: 'Inscripción con prerrequisitos',
    id_cliente: 1,
    id_item: 2,
    fecha: '2025-09-20',
    estado: 'En revisión'
  }
];

// Usuarios mock
export const mockUsers = [
  {
    id: 1,
    nombre: 'Admin',
    apellido: 'Sistema',
    email: 'admin@example.com',
    password: '123456',
    rol: 'Administrador'
  },
  {
    id: 2,
    nombre: 'Docente',
    apellido: 'Principal',
    email: 'docente@example.com',
    password: '123456',
    rol: 'Docente'
  }
];
