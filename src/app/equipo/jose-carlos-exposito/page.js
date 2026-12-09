import PerfilProfesional from "@/components/PerfilProfesional";

export const metadata = {
  title: 'José Carlos Expósito, Psicólogo y Sexólogo | Vincula Tu Mente',
  description: 'José Carlos Expósito, psicólogo y sexólogo (M-43582). Educación afectivo-sexual y orientación educativa no sanitaria en Vincula Tu Mente, Alcalá de Henares.',
  alternates: { canonical: 'https://vinculatumente.es/equipo/jose-carlos-exposito' },
};

// Alcance NO sanitario: sin botones de sesión ni de consulta.
const areasJoseCarlos = [
  {
    icon: 'shield',
    label: 'Enfoques y modelos psicológicos',
    items: [
      { title: 'Orientación Cognitivo-Conductual', desc: 'Enfoque basado en la relación entre pensamientos, emociones y comportamientos, y en la comprensión de los procesos psicológicos desde una perspectiva cognitivo-conductual.' },
      { title: 'Terapia Cognitiva', desc: 'Formación en los fundamentos del enfoque cognitivo y herramientas relacionadas con la identificación y comprensión de patrones de pensamiento.' },
    ],
  },
  {
    icon: 'heart',
    label: 'Sexología, sexualidad y relaciones humanas',
    items: [
      { title: 'Educación en Sexología y Sexualidad Humana', desc: 'Formación centrada en el conocimiento de la sexualidad humana, la educación afectivo-sexual y el bienestar sexual.' },
    ],
  },
  {
    icon: 'sparkle',
    label: 'Psicología y salud mental',
    items: [
      { title: 'Trastorno de Personalidad por Dependencia', desc: 'Formación sobre las características de los patrones de dependencia y su relación con los vínculos y las relaciones interpersonales.' },
      { title: 'Trastorno Bipolar', desc: 'Conocimientos sobre sus principales características, manifestaciones y aspectos psicológicos asociados.' },
      { title: 'Trastorno Obsesivo-Compulsivo (TOC)', desc: 'Formación sobre los pensamientos obsesivos, las conductas compulsivas y los principales modelos explicativos.' },
      { title: 'Trastornos de la Conducta Alimentaria (TCA)', desc: 'Formación como Técnico Especialista en TCA, centrada en el conocimiento de estos trastornos y sus principales características.' },
    ],
  },
  {
    icon: 'floret',
    label: 'Desarrollo personal',
    items: [
      { title: 'Promoción y Técnicas de Habilidades Sociales', desc: 'Formación orientada al conocimiento y desarrollo de habilidades de comunicación, asertividad y relaciones interpersonales.' },
    ],
  },
];

const perfil = {
  eyebrow: 'Psicólogo y Sexólogo',
  nombre: 'José Carlos Expósito',
  colegiada: 'N.º Colegiado M-43582 · Colegio Oficial de la Psicología de Madrid',
  foto: { src: '/media/jose-carlos-exposito-perfil.jpg', alt: 'José Carlos Expósito, psicólogo y sexólogo' },
  bio: [
    <>Soy <strong>psicólogo y sexólogo</strong>, con formación en sexualidad humana, relaciones afectivas y diferentes áreas de la psicología. Mi enfoque integra la escucha, el respeto a la diversidad y el conocimiento científico para favorecer una comprensión informada de la sexualidad y las relaciones.</>,
    <>En Vincula Tu Mente participo en <strong>actividades de educación afectivo-sexual y orientación educativa no sanitaria</strong>, desde una perspectiva cercana y libre de juicios. Las consultas de evaluación y tratamiento psicológico sanitario son atendidas por profesionales habilitados.</>,
  ],
  accion: { href: '/contacto', label: 'Reservar sesión' },
  formacion: {
    titulo: 'Una base académica sólida al servicio del bienestar',
    textos: [
      <>Graduado en Psicología por la <strong>Universidad Europea Miguel de Cervantes</strong> y Máster en Sexología por la <strong>Universidad de Extremadura</strong>.</>,
    ],
    tarjetas: [
      { icon: 'cap',   title: 'Grado en Psicología',  sub: 'Universidad Europea Miguel de Cervantes' },
      { icon: 'heart', title: 'Máster en Sexología', sub: 'Universidad de Extremadura' },
    ],
  },
  areas: {
    eyebrow: 'Formación',
    titulo: 'Áreas de formación y conocimientos',
    secciones: areasJoseCarlos,
  },
  cierre: {
    titulo: '¿Quieres empezar?',
    texto: 'Reserva una primera consulta sin compromiso. Presencial en Alcalá de Henares u online desde cualquier punto de España.',
    accion: { href: '/contacto', label: 'Reservar sesión' },
  },
};

export default function JoseCarlosExpositoPage() {
  return <PerfilProfesional perfil={perfil} />;
}
