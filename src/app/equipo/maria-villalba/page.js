import PerfilProfesional from "@/components/PerfilProfesional";

export const metadata = {
  title: 'María Villalba, Psicóloga General Sanitaria y Sexóloga | Vincula Tu Mente',
  description: 'María Villalba, psicóloga general sanitaria y sexóloga (M-43581). Acompaña a personas adultas, parejas, niñas, niños y adolescentes: ansiedad, relaciones, trauma y apego, y sexualidad. Presencial en Alcalá de Henares y online.',
  alternates: { canonical: 'https://vinculatumente.es/equipo/maria-villalba' },
};

const areasMaria = [
  {
    icon: 'heart',
    label: 'Sexología, Terapia de Pareja y Vínculos',
    items: [
      { title: 'Especialización en Sexología y Sexualidad Humana', desc: 'Aplicada a la terapia sexual individual, educación afectivo-sexual y promoción de la sexualidad positiva.' },
      { title: 'Curso específico en Eyaculación Precoz', desc: 'Orientado al abordaje clínico y la mejora de la autoestima sexual.' },
      { title: 'Terapia de Pareja e Intervención ante celopatías e infidelidades', desc: 'Especialización para la resolución de conflictos vinculares, mejora de la comunicación y la intimidad.' },
      { title: 'Mediación en conflictos familiares y con adolescentes', desc: 'Formación orientada a mejorar la convivencia, la comunicación efectiva y la gestión de crisis en el hogar.' },
      { title: 'Prevención Combinada del VIH (PrEP)', desc: 'Formación enfocada en la psicoeducación y la sexualidad informada y segura.' },
    ],
  },
  {
    icon: 'shield',
    label: 'Trauma, Violencia y Psicología Forense',
    items: [
      { title: 'Terapia EMDR (Nivel I y II)', desc: 'Especialización fundamental para la intervención en trauma complejo, trauma relacional y desensibilización de experiencias traumáticas adultas e infantiles.' },
      { title: 'Intervención en Abuso Sexual Infantil (ASI) y Certificado Barnahus', desc: 'Formación aplicada para la prevención, detección y tratamiento de la violencia sexual en la infancia.' },
      { title: 'Intervención en Mujeres Víctimas de Violencia de Género (VG)', desc: 'Especialización para la evaluación, acompañamiento emocional e impacto psicológico de la violencia.' },
      { title: 'Psicología Forense', desc: 'Curso de elaboración de informes periciales y forenses, aplicado a contextos de violencia de género y evaluaciones clínicas integrales.' },
    ],
  },
  {
    icon: 'sparkle',
    label: 'Salud Mental Clínica y Trastornos',
    items: [
      { title: 'Técnico Especialista en TCA (Trastornos de la Conducta Alimentaria)', desc: 'Aplicado para la detección temprana, evaluación y tratamiento cognitivo-conductual.' },
      { title: 'Trastornos Psicóticos y Psicofarmacología', desc: 'Curso enfocado en la psicoeducación para familias, cuidadores y el manejo de primeros episodios psicóticos.' },
      { title: 'Prevención de la autolesión y el suicidio', desc: 'Formación orientada a la evaluación del riesgo suicida, empoderamiento social y derivación.' },
      { title: 'Evaluación Clínica y Terapia Cognitivo-Conductual (TCC)', desc: 'Base metodológica para el diagnóstico diferencial, reestructuración cognitiva y tratamiento de la ansiedad, estrés y bajo estado de ánimo.' },
    ],
  },
  {
    icon: 'floret',
    label: 'Diversidad y Transiciones Vitales',
    items: [
      { title: 'Psicología Afirmativa LGTBI+', desc: 'Especialidad para acompañar a personas en su identidad, orientación o expresión de género, creando un espacio de consulta seguro y promoviendo la inclusión en empresas y colegios.' },
      { title: 'Acompañamiento Perinatal y Transiciones', desc: 'Formación especializada en "Mapaternidad", abordaje de la menopausia, competencias en lactancia inducida y procesos reproductivos no normativos.' },
    ],
  },
  {
    icon: 'briefcase',
    label: 'Psicología Laboral, Organizacional y Desarrollo Personal',
    items: [
      { title: 'Prevención del Acoso Laboral (Mobbing) y Micromachismos', desc: 'Especialización orientada a intervenir sobre el clima laboral y ofrecer estrategias de afrontamiento en entornos de trabajo.' },
      { title: 'Planes de Igualdad en Empresas y Perspectiva de Género', desc: 'Formación para la implementación práctica y legal de políticas de equidad en las plantillas y la dirección.' },
      { title: 'Mindfulness, Work-Life Balance y Resiliencia', desc: 'Herramientas aplicadas para la gestión del estrés crónico, la prevención del burnout y el fomento del autocontrol emocional.' },
      { title: 'Liderazgo e Inteligencia Emocional', desc: 'Formación aplicada para mandos intermedios y directivos.' },
      { title: 'Comunicación Efectiva, Negociación y Resolución de Problemas', desc: 'Especialización transversal para mejorar las "soft skills" tanto en reorientación laboral como en conflictos relacionales.' },
    ],
  },
];

const perfil = {
  eyebrow: 'Psicóloga General Sanitaria y Sexóloga',
  nombre: 'María Villalba',
  colegiada: 'N.º Colegiada M-43581 · Colegio Oficial de la Psicología de Madrid',
  foto: { src: '/media/maria-villalba-perfil.jpg', alt: 'María Villalba, psicóloga general sanitaria y sexóloga' },
  bio: [
    <>Soy <strong>psicóloga general sanitaria y sexóloga</strong>. Acompaño a personas adultas, parejas, niñas, niños y adolescentes desde una perspectiva <strong>integradora, cercana y basada en el conocimiento científico</strong>.</>,
    <>Trabajo con dificultades emocionales, ansiedad, relaciones y vínculos, trauma y apego, y sexualidad, adaptando el proceso a las necesidades de cada persona.</>,
    <>Mi objetivo es ofrecer un <strong>espacio de escucha y confianza</strong> donde puedas comprender lo que estás viviendo y trabajar herramientas que favorezcan tu bienestar. La terapia se construye de forma conjunta, con respeto a tu historia, tu ritmo y tu diversidad.</>,
    <>Atención presencial en Alcalá de Henares y online.</>,
  ],
  accion: { href: '/contacto', label: 'Reservar sesión' },
  formacion: {
    titulo: 'Una base académica sólida al servicio del bienestar',
    textos: [
      <>Graduada en Psicología por la <strong>Universidad Europea Miguel de Cervantes</strong> y especializada con el <strong>Máster en Sexología: Educación, Terapia Sexual y de Pareja</strong> (Universidad de Extremadura).</>,
      <>Con formación permanente en <strong>terapia EMDR</strong>, <strong>psicología infanto-juvenil</strong>, trauma, apego y perspectiva de género, para ofrecer un acompañamiento riguroso y actualizado.</>,
    ],
    tarjetas: [
      { icon: 'cap',     title: 'Grado en Psicología',                           sub: 'Universidad Europea Miguel de Cervantes' },
      { icon: 'heart',   title: 'Máster en Sexología: Terapia Sexual y de Pareja', sub: 'Universidad de Extremadura' },
      { icon: 'sparkle', title: 'Terapia EMDR (Niveles I y II)',                  sub: 'UNED · Trauma complejo y apego' },
      { icon: 'user',    title: 'Máster en Psicología Infantil y Juvenil',        sub: 'Edeca · Acompañamiento a niñas, niños y adolescentes' },
    ],
  },
  areas: {
    eyebrow: 'Especializaciones y áreas de trabajo',
    titulo: 'Formación especializada y en permanente actualización',
    secciones: areasMaria,
  },
  cierre: {
    titulo: '¿Quieres empezar?',
    texto: 'Reserva una primera consulta sin compromiso. Presencial en Alcalá de Henares u online desde cualquier punto de España.',
    accion: { href: '/contacto', label: 'Reservar sesión' },
  },
};

export default function MariaVillalbaPage() {
  return <PerfilProfesional perfil={perfil} />;
}
