// Todo el contenido del sitio está acá: editá este archivo para actualizar el portfolio.

export const perfil = {
  nombre: 'Eduardo Correa',
  rol: 'Desarrollador Backend',
  // TODO: reemplazar por tu propia bio
  bio: [
    'Desarrollo backend con Java y Spring Boot, y también trabajo con .NET.',
    'Me interesan la arquitectura limpia (hexagonal, DDD), las APIs bien diseñadas y automatizar el desarrollo con agentes de IA.',
  ],
  contacto: {
    github: 'https://github.com/ejctecco',
    linkedin: 'https://www.linkedin.com/in/eduardo-javier-correa-tecco-8a835616b/',
    email: 'ejctecco@gmail.com',
  },
}

// estado: 'activo' | 'en-desarrollo' | 'terminado'
export const proyectos = [
  {
    nombre: 'Equipo de agentes con Claude Code',
    destacado: true,
    estado: 'activo',
    descripcion:
      'Un equipo de agentes de IA que trabaja como un equipo de desarrollo: PO, arquitecto, desarrolladores en paralelo, QA, auditor y documentador, coordinados con comandos como /feature y /bugfix.',
    puntos: [
      'Agentes con rol, modelo y herramientas acotadas (el auditor y el arquitecto solo leen).',
      'Desarrolladores en git worktrees aislados para trabajar en paralelo sin pisarse.',
      'Ciclo de calidad: QA y auditor devuelven el trabajo hasta que pasa los tests y la revisión.',
      'Hook que protege main/develop: sin push forzado ni commits directos.',
    ],
    stack: ['Claude Code', 'Subagentes', 'Skills', 'Hooks', 'Node.js', 'Git'],
    repo: 'https://github.com/ejctecco/claude-equipo-agentes',
  },
  {
    nombre: 'ERP modular',
    estado: 'en-desarrollo',
    descripcion:
      'Backend de un ERP (pedidos, productos, catálogos y auditoría) con arquitectura hexagonal en módulos Gradle y persistencia políglota.',
    puntos: [
      'Módulos: domain, application, infrastructure, api y common.',
      'PostgreSQL para pedidos y productos, MongoDB para catálogos y auditoría, Redis como caché.',
      'Modelo de dominio DDD especificado en TOML para generarlo con IA.',
      'Entorno completo con Docker Compose.',
    ],
    stack: ['Java 25', 'Spring Boot 4', 'Gradle', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
    repo: '', // TODO: el repo de Tecco2020 es privado o no existe (404); poner el enlace cuando sea público
  },
  {
    nombre: 'Agenda online',
    estado: 'en-desarrollo',
    descripcion:
      'Backend para gestionar turnos y agendas de empresas.',
    puntos: [],
    stack: ['Java', 'Spring Boot'],
    repo: '',
  },
]

export const stack = [
  { grupo: 'Lenguajes', items: ['Java', 'C#', 'JavaScript', 'SQL'] },
  { grupo: 'Backend', items: ['Spring Boot', 'Spring Data JPA', 'ASP.NET Core', 'REST APIs'] },
  { grupo: 'Datos', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { grupo: 'Herramientas', items: ['Git', 'Docker', 'Gradle', 'Maven', 'Claude Code'] },
  { grupo: 'Arquitectura', items: ['Hexagonal', 'DDD', 'Módulos'] },
]
