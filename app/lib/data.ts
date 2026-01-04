export interface Course {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  level?: string;
  timeCommitment?: string;
  format?: string;
  category: "idiomas" | "musica" | "negocios" | "tecnologia";
  accentColor: string;
  features: string[];
  forWhom: string[];
  curriculum: string[];
  language: "es" | "en";
  whatsappMessage: string;
}

export interface Teacher {
  id: string;
  name: string;
  specialization: string;
  bio: string;
  courses: string[];
  whatsappPhone: string;
}

export const courses: Course[] = [
  // English Courses - Fast Track
  {
    slug: "ingles-rapido",
    title: "Inglés Fast-Track",
    shortDescription:
      "Para quienes tienen poco tiempo pero quieren resultados reales. Sesiones cortas y prácticas.",
    fullDescription:
      "El programa Fast-Track está diseñado para profesionales ocupados que necesitan mejorar su inglés sin sacrificar su agenda. Con sesiones de 30-45 minutos enfocadas en situaciones reales, lograrás comunicarte con confianza en semanas, no meses.",
    level: "Todos los niveles",
    timeCommitment: "2-4 hrs/semana",
    format: "Fast-Track",
    category: "idiomas",
    accentColor: "bg-secondary",
    features: [
      "Sesiones de 30-45 minutos",
      "Horarios 100% flexibles",
      "Enfoque en conversación práctica",
      "Material personalizado",
      "Seguimiento por WhatsApp",
      "Sin tareas largas ni tediosas",
    ],
    forWhom: [
      "Profesionales con agendas ocupadas",
      "Quienes necesitan inglés para viajes",
      "Personas que quieren mantener su nivel",
      "Quienes buscan resultados rápidos",
    ],
    curriculum: [
      "Evaluación inicial y plan personalizado",
      "Vocabulario esencial por contexto",
      "Estructuras gramaticales prácticas",
      "Pronunciación y fluidez",
      "Situaciones de la vida real",
      "Práctica conversacional intensiva",
    ],
    language: "es",
    whatsappMessage:
      "Hola! Me interesa el curso de Inglés Fast-Track. ¿Podrían darme más información?",
  },
  // English Courses - Intensive
  {
    slug: "ingles-intensivo",
    title: "Inglés Intensivo",
    shortDescription:
      "Inmersión total para quienes quieren dominar el idioma. Alta dedicación, resultados garantizados.",
    fullDescription:
      "Nuestro programa intensivo es para quienes están comprometidos con dominar el inglés. Con alta carga horaria y metodología de inmersión, pasarás de principiante a conversacional en tiempo récord. Ideal para quienes pueden dedicar tiempo significativo al aprendizaje.",
    level: "Todos los niveles",
    timeCommitment: "10-15 hrs/semana",
    format: "Intensivo",
    category: "idiomas",
    accentColor: "bg-accent",
    features: [
      "10-15 horas semanales de práctica",
      "Inmersión total en el idioma",
      "Clases individuales + grupales",
      "Material extensivo incluido",
      "Evaluaciones semanales de progreso",
      "Certificado al completar cada nivel",
    ],
    forWhom: [
      "Estudiantes dedicados al aprendizaje",
      "Quienes preparan exámenes internacionales",
      "Profesionales en transición laboral",
      "Personas con tiempo disponible",
    ],
    curriculum: [
      "Gramática completa nivel por nivel",
      "Vocabulario extensivo por temáticas",
      "Comprensión auditiva y lectora",
      "Expresión oral y escrita",
      "Cultura anglosajona",
      "Preparación para certificaciones",
    ],
    language: "es",
    whatsappMessage:
      "Hola! Me interesa el curso de Inglés Intensivo. ¿Podrían darme más información?",
  },
  // Spanish Courses (in English)
  {
    slug: "spanish-fast-track",
    title: "Spanish Fast-Track",
    shortDescription:
      "Learn Spanish quickly with short, practical sessions. Perfect for busy professionals.",
    fullDescription:
      "Our Fast-Track Spanish program is designed for busy professionals who want to learn Spanish without disrupting their schedule. With 30-45 minute sessions focused on real-life situations, you'll be communicating confidently in weeks, not months.",
    level: "All levels",
    timeCommitment: "2-4 hrs/week",
    format: "Fast-Track",
    category: "idiomas",
    accentColor: "bg-tertiary",
    features: [
      "30-45 minute sessions",
      "100% flexible schedule",
      "Focus on practical conversation",
      "Personalized materials",
      "WhatsApp support",
      "No long, tedious homework",
    ],
    forWhom: [
      "Busy professionals",
      "Travelers to Spanish-speaking countries",
      "Those wanting to maintain their level",
      "People seeking quick results",
    ],
    curriculum: [
      "Initial assessment and personalized plan",
      "Essential vocabulary by context",
      "Practical grammar structures",
      "Pronunciation and fluency",
      "Real-life situations",
      "Intensive conversational practice",
    ],
    language: "en",
    whatsappMessage:
      "Hi! I'm interested in the Spanish Fast-Track course. Could you give me more information?",
  },
  {
    slug: "spanish-intensive",
    title: "Spanish Intensive",
    shortDescription:
      "Total immersion for those committed to mastering Spanish. High dedication, guaranteed results.",
    fullDescription:
      "Our intensive Spanish program is for those committed to mastering the language. With high weekly hours and immersion methodology, you'll go from beginner to conversational in record time. Ideal for those who can dedicate significant time to learning.",
    level: "All levels",
    timeCommitment: "10-15 hrs/week",
    format: "Intensive",
    category: "idiomas",
    accentColor: "bg-tertiary",
    features: [
      "10-15 hours of weekly practice",
      "Total language immersion",
      "Individual + group classes",
      "Extensive materials included",
      "Weekly progress evaluations",
      "Certificate upon level completion",
    ],
    forWhom: [
      "Dedicated language learners",
      "Those preparing for DELE exams",
      "Professionals relocating to Spanish-speaking countries",
      "People with available time",
    ],
    curriculum: [
      "Complete grammar level by level",
      "Extensive vocabulary by themes",
      "Listening and reading comprehension",
      "Oral and written expression",
      "Hispanic culture",
      "Certification preparation",
    ],
    language: "en",
    whatsappMessage:
      "Hi! I'm interested in the Spanish Intensive course. Could you give me more information?",
  },
  // Music
  {
    slug: "musica",
    title: "Música",
    shortDescription:
      "Aprende a tocar, cantar o componer. Clases personalizadas para todos los niveles.",
    fullDescription:
      "Nuestras clases de música están diseñadas para despertar tu creatividad musical. Ya sea que quieras aprender un instrumento, mejorar tu voz o crear tus propias composiciones, te acompañamos en cada paso del camino.",
    level: "Todos los niveles",
    timeCommitment: "Flexible",
    category: "musica",
    accentColor: "bg-purple-600",
    features: [
      "Clases individuales personalizadas",
      "Múltiples instrumentos disponibles",
      "Teoría musical aplicada",
      "Repertorio a tu gusto",
      "Grabación de tus progresos",
      "Preparación para audiciones",
    ],
    forWhom: [
      "Principiantes absolutos",
      "Músicos que quieren mejorar",
      "Quienes buscan un hobby creativo",
      "Preparación para estudios formales",
    ],
    curriculum: [
      "Fundamentos de teoría musical",
      "Técnica instrumental/vocal",
      "Lectura de partituras",
      "Entrenamiento auditivo",
      "Repertorio progresivo",
      "Performance y escenario",
    ],
    language: "es",
    whatsappMessage:
      "Hola! Me interesa tomar clases de música. ¿Podrían darme más información?",
  },
  // AI for Professionals
  {
    slug: "ia-profesionales",
    title: "IA para Profesionales",
    shortDescription:
      "Domina las herramientas de inteligencia artificial para potenciar tu trabajo.",
    fullDescription:
      "La inteligencia artificial está transformando todas las industrias. Este curso te enseña a usar herramientas como ChatGPT, Claude, Midjourney y más para multiplicar tu productividad y destacar en tu campo profesional.",
    level: "Principiante a Intermedio",
    timeCommitment: "4-6 hrs/semana",
    category: "tecnologia",
    accentColor: "bg-cyan-600",
    features: [
      "Herramientas de IA actualizadas",
      "Casos prácticos de tu industria",
      "Proyectos aplicados reales",
      "Automatización de tareas",
      "Generación de contenido",
      "Análisis de datos con IA",
    ],
    forWhom: [
      "Profesionales de cualquier industria",
      "Emprendedores y freelancers",
      "Equipos de marketing y ventas",
      "Creativos y diseñadores",
    ],
    curriculum: [
      "Introducción a la IA generativa",
      "Prompting efectivo",
      "ChatGPT y Claude avanzado",
      "Generación de imágenes y video",
      "Automatización con IA",
      "Ética y mejores prácticas",
    ],
    language: "es",
    whatsappMessage:
      "Hola! Me interesa el curso de IA para Profesionales. ¿Podrían darme más información?",
  },
  // Sales
  {
    slug: "ventas",
    title: "Ventas",
    shortDescription:
      "Técnicas modernas de ventas para cerrar más negocios y construir relaciones duraderas.",
    fullDescription:
      "Las ventas han cambiado. Este curso te enseña técnicas modernas de prospección, negociación y cierre que funcionan en el mundo digital. Aprende a vender sin ser agresivo y a construir relaciones que generan clientes recurrentes.",
    level: "Todos los niveles",
    timeCommitment: "4-6 hrs/semana",
    category: "negocios",
    accentColor: "bg-rose-600",
    features: [
      "Técnicas de ventas consultivas",
      "Prospección en redes sociales",
      "Negociación y manejo de objeciones",
      "Cierre de ventas efectivo",
      "CRM y seguimiento",
      "Role-plays y práctica real",
    ],
    forWhom: [
      "Vendedores que quieren mejorar",
      "Emprendedores",
      "Profesionales independientes",
      "Equipos comerciales",
    ],
    curriculum: [
      "Psicología del comprador",
      "Prospección moderna",
      "Presentaciones efectivas",
      "Manejo de objeciones",
      "Técnicas de cierre",
      "Seguimiento y fidelización",
    ],
    language: "es",
    whatsappMessage:
      "Hola! Me interesa el curso de Ventas. ¿Podrían darme más información?",
  },
  // Marketing
  {
    slug: "marketing",
    title: "Marketing Digital",
    shortDescription:
      "Estrategias de marketing digital para hacer crecer tu negocio o marca personal.",
    fullDescription:
      "El marketing digital es esencial para cualquier negocio moderno. Aprende a crear estrategias efectivas en redes sociales, email marketing, contenido y publicidad digital que generen resultados medibles.",
    level: "Principiante a Intermedio",
    timeCommitment: "4-6 hrs/semana",
    category: "negocios",
    accentColor: "bg-indigo-600",
    features: [
      "Estrategia de contenidos",
      "Redes sociales orgánicas",
      "Publicidad digital (Meta, Google)",
      "Email marketing",
      "Analytics y métricas",
      "Proyectos con tu propio negocio",
    ],
    forWhom: [
      "Emprendedores y pequeños negocios",
      "Profesionales de marketing tradicional",
      "Community managers",
      "Freelancers y creativos",
    ],
    curriculum: [
      "Fundamentos del marketing digital",
      "Estrategia de contenidos",
      "Redes sociales orgánicas",
      "Introducción a la publicidad digital",
      "Email marketing efectivo",
      "Análisis y optimización",
    ],
    language: "es",
    whatsappMessage:
      "Hola! Me interesa el curso de Marketing Digital. ¿Podrían darme más información?",
  },
];

export const teachers: Teacher[] = [
  {
    id: "prof-maria",
    name: "María González",
    specialization: "Idiomas y Música",
    bio: "Profesora certificada de inglés, español y música con más de 10 años de experiencia. Apasionada por la enseñanza personalizada y métodos innovadores que hacen el aprendizaje divertido y efectivo.",
    courses: [
      "ingles-rapido",
      "ingles-intensivo",
      "spanish-fast-track",
      "spanish-intensive",
      "musica",
    ],
    whatsappPhone: "1234567890",
  },
  {
    id: "prof-carlos",
    name: "Carlos Ramírez",
    specialization: "IA y Tecnología",
    bio: "Ingeniero de software y consultor en inteligencia artificial. Ayuda a profesionales y empresas a aprovechar el poder de la IA para transformar su trabajo y multiplicar su productividad.",
    courses: ["ia-profesionales"],
    whatsappPhone: "1234567890",
  },
  {
    id: "prof-ana",
    name: "Ana Martínez",
    specialization: "Ventas y Negocios",
    bio: "Ejecutiva comercial con 15 años liderando equipos de ventas. Experta en ventas consultivas, negociación y desarrollo de estrategias comerciales que generan resultados reales.",
    courses: ["ventas"],
    whatsappPhone: "1234567890",
  },
  {
    id: "prof-luis",
    name: "Luis Hernández",
    specialization: "Marketing Digital",
    bio: "Especialista en marketing digital con experiencia en agencias y startups. Ha ayudado a cientos de negocios a crecer su presencia online y generar leads cualificados.",
    courses: ["marketing"],
    whatsappPhone: "1234567890",
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getTeacherById(id: string): Teacher | undefined {
  return teachers.find((teacher) => teacher.id === id);
}

export function getTeachersByCourse(courseSlug: string): Teacher[] {
  return teachers.filter((teacher) => teacher.courses.includes(courseSlug));
}

export function getCoursesByCategory(category: Course["category"]): Course[] {
  return courses.filter((course) => course.category === category);
}

