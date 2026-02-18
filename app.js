/* =============================================
   TECNOEF — app.js
   Lógica principal: datos, grid, modal,
   modo oscuro y seguimiento de progreso.
============================================= */


/* =============================================
   1. DATOS DE LOS 5 TEMAS
   Para agregar un nuevo tema, añade un objeto
   con la misma estructura al array TEMAS.
============================================= */
const TEMAS = [

    /* -------- TEMA 0 · Gamificación -------- */
    {
        id: 0,
        icono:    "🎮",
        titulo:   "Gamificación",
        etiqueta: "Motivación y juego",
        color:    "#6366f1",

        resumen: `La gamificación aplica elementos de los videojuegos —puntos, niveles,
                  retos y recompensas— en entornos educativos. En Educación Física, convierte
                  actividades cotidianas en experiencias motivadoras que fomentan la competencia
                  sana y la colaboración. Los estudiantes asimilan reglas, técnicas e historia
                  deportiva mientras "juegan", reduciendo el rechazo a la teoría y elevando
                  la participación activa en clase.`,

        herramientas: [
            {
                icono:  "🟣",
                nombre: "Kahoot!",
                desc:   "Cuestionarios en tiempo real con ranking y puntuación. Ideal para repasar reglas deportivas, historia olímpica o anatomía básica de forma competitiva y divertida.",
                url:    "https://kahoot.com"
            },
            {
                icono:  "🟡",
                nombre: "Classcraft",
                desc:   "Convierte el aula en un RPG: los estudiantes ganan puntos de experiencia por participar y trabajar en equipo. Gestiona comportamiento y motivación durante toda la unidad.",
                url:    "https://classcraft.com"
            },
            {
                icono:  "🟠",
                nombre: "Educaplay",
                desc:   "Crea actividades lúdicas (sopas de letras, crucigramas, emparejamientos) para reforzar conceptos teóricos de Educación Física sin necesidad de cuenta de pago.",
                url:    "https://educaplay.com"
            }
        ],

        usoprofesor:       `El profesor crea un Kahoot de 10 preguntas sobre las reglas del fútbol sala
                            antes de comenzar la unidad. Los estudiantes juegan en sus celulares durante
                            los primeros 10 minutos de clase. Los errores más comunes se discuten
                            colectivamente como punto de partida de la práctica.`,

        aprendeestudiante: `El estudiante asimila conceptos teóricos (reglas, técnicas, historia) de
                            forma activa y sin presión, motivado por el formato de juego y la
                            competencia sana con sus compañeros.`
    },

    /* -------- TEMA 1 · Inteligencia Artificial -------- */
    {
        id: 1,
        icono:    "🤖",
        titulo:   "Inteligencia Artificial en Educación Física",
        etiqueta: "IA y personalización",
        color:    "#10b981",

        resumen: `La inteligencia artificial puede analizar movimientos, sugerir planes de
                  entrenamiento personalizados y generar recursos didácticos en segundos.
                  En Educación Física, la IA ayuda al profesor a diseñar actividades adaptadas
                  a cada estudiante, detectar limitaciones físicas y ahorrar tiempo de
                  planificación, haciendo las clases más eficientes e inclusivas sin
                  necesidad de conocimientos técnicos avanzados.`,

        herramientas: [
            {
                icono:  "💬",
                nombre: "ChatGPT",
                desc:   "Crea planes de clase, rutinas de ejercicio diferenciadas y adapta actividades para estudiantes con necesidades especiales. Solo debes describir lo que necesitas en lenguaje natural.",
                url:    "https://chatgpt.com"
            },
            {
                icono:  "🔵",
                nombre: "Google Gemini",
                desc:   "IA multimodal de Google que analiza imágenes y texto. Útil para pedir retroalimentación sobre técnicas deportivas o generar materiales visuales de apoyo para la clase.",
                url:    "https://gemini.google.com"
            },
            {
                icono:  "🪄",
                nombre: "Gamma.app",
                desc:   "Genera presentaciones y documentos visuales de forma automática con IA. El profesor describe el tema y obtiene un material listo para proyectar en minutos.",
                url:    "https://gamma.app"
            }
        ],

        usoprofesor:       `El profesor usa ChatGPT para crear una rutina de calentamiento diferenciada:
                            una versión para estudiantes con buena condición física y otra para quienes
                            tienen limitaciones físicas o médicas. En menos de 5 minutos tiene dos
                            planificaciones listas, personalizadas y fundamentadas.`,

        aprendeestudiante: `El estudiante comprende que la tecnología puede personalizar el entrenamiento
                            y descubre la IA como herramienta de apoyo para la salud y el rendimiento,
                            no como un reemplazo del esfuerzo y el movimiento.`
    },

    /* -------- TEMA 2 · Plataformas Virtuales -------- */
    {
        id: 2,
        icono:    "🖥️",
        titulo:   "Plataformas Virtuales Educativas",
        etiqueta: "Gestión del aprendizaje",
        color:    "#f59e0b",

        resumen: `Las plataformas virtuales son espacios digitales donde el profesor organiza
                  contenidos, asigna tareas, comparte recursos y se comunica con los estudiantes.
                  En Educación Física, permiten compartir videos de técnicas deportivas, crear
                  foros de reflexión y evaluar a distancia, ampliando el aprendizaje más allá
                  del patio y promoviendo la autonomía del estudiante fuera del horario de clase.`,

        herramientas: [
            {
                icono:  "🟢",
                nombre: "Google Classroom",
                desc:   "Plataforma gratuita de Google para gestionar clases: publicar material, asignar tareas y calificar. Integra Drive, Forms y Meet sin costo adicional.",
                url:    "https://classroom.google.com"
            },
            {
                icono:  "📌",
                nombre: "Padlet",
                desc:   "Muro colaborativo digital donde profesores y estudiantes publican notas, videos e imágenes. Excelente para recopilar evidencias de actividad física o reflexiones post-clase.",
                url:    "https://padlet.com"
            },
            {
                icono:  "🎬",
                nombre: "Edpuzzle",
                desc:   "Inserta preguntas interactivas dentro de videos. El profesor sube un video de técnica deportiva y agrega preguntas que los estudiantes responden mientras lo visualizan.",
                url:    "https://edpuzzle.com"
            }
        ],

        usoprofesor:       `El profesor publica en Google Classroom un video de Edpuzzle sobre la
                            técnica del pase en básquet con preguntas incrustadas. Los estudiantes lo
                            ven en casa y llegan a clase listos para practicar. En Padlet, cada uno
                            comparte una foto de su actividad física del fin de semana.`,

        aprendeestudiante: `El estudiante desarrolla autonomía al gestionar su propio aprendizaje fuera
                            del aula, comprendiendo que la Educación Física tiene una dimensión teórica
                            y reflexiva que complementa —y da sentido a— la práctica.`
    },

    /* -------- TEMA 3 · Tecnología en el Deporte -------- */
    {
        id: 3,
        icono:    "⚽",
        titulo:   "Tecnología en el Deporte",
        etiqueta: "Rendimiento y análisis",
        color:    "#ef4444",

        resumen: `Los wearables, el videoanálisis y los sensores de movimiento están
                  transformando cómo entrenamos y competimos. En Educación Física, estas
                  tecnologías permiten registrar el rendimiento con datos objetivos, analizar
                  técnicas deportivas cuadro a cuadro y hacer visible el progreso individual,
                  generando una retroalimentación precisa que va mucho más allá de la
                  corrección verbal tradicional.`,

        herramientas: [
            {
                icono:  "📹",
                nombre: "Hudl Technique",
                desc:   "App gratuita para grabar y analizar movimientos en cámara lenta. El profesor filma la ejecución técnica de un estudiante y revisa frame a frame para dar retroalimentación visual precisa.",
                url:    "https://www.hudl.com/products/technique"
            },
            {
                icono:  "🏃",
                nombre: "Google Fit",
                desc:   "Registra pasos, distancia, tiempo activo y frecuencia cardíaca (con dispositivo compatible). Útil para que los estudiantes monitoreen su actividad física diaria fuera de clase.",
                url:    "https://www.google.com/fit/"
            },
            {
                icono:  "📊",
                nombre: "Dartfish EasyTag",
                desc:   "Etiqueta acciones en tiempo real durante un partido o ejercicio para analizarlas estadísticamente después. Permite identificar patrones de juego y áreas de mejora colectiva.",
                url:    "https://www.dartfish.com"
            }
        ],

        usoprofesor:       `El profesor graba con Hudl Technique a los estudiantes ejecutando el salto
                            de longitud. Proyecta el video en cámara lenta y, junto a la clase,
                            identifican errores comunes de técnica (posición del cuerpo, brazos, caída).
                            Cada estudiante recibe retroalimentación visual, no solo verbal.`,

        aprendeestudiante: `El estudiante observa su propio movimiento desde fuera, desarrolla
                            conciencia corporal y comprende el gesto técnico de manera objetiva.
                            Aprende a usar datos y video como herramientas de mejora personal,
                            igual que los deportistas de alto rendimiento.`
    },

    /* -------- TEMA 4 · Apps de Evaluación -------- */
    {
        id: 4,
        icono:    "📱",
        titulo:   "Apps Móviles para Evaluación Física",
        etiqueta: "Medición y seguimiento",
        color:    "#3b82f6",

        resumen: `Las aplicaciones móviles convierten el smartphone en un instrumento de
                  evaluación física accesible y gratuito. Permiten registrar tiempos,
                  repeticiones, distancias y progreso a lo largo del tiempo. En Educación
                  Física, facilitan la evaluación continua y objetiva, eliminan el papel y
                  posibilitan que el estudiante compare su rendimiento consigo mismo, no
                  solo con el resto de la clase.`,

        herramientas: [
            {
                icono:  "⏱️",
                nombre: "Cronómetro Online (justastopwatch)",
                desc:   "Cronómetro gratuito y de alta precisión para medir tiempos en pruebas físicas (test de Cooper, carreras, circuitos). Simple, sin registro ni anuncios, funciona desde el navegador.",
                url:    "https://www.justastopwatch.com"
            },
            {
                icono:  "📋",
                nombre: "Google Forms + Sheets",
                desc:   "Formulario gratuito para registrar datos de evaluación física (nombre, test, resultado, fecha). Los datos se guardan automáticamente en Sheets, lista para analizar y graficar el progreso.",
                url:    "https://forms.google.com"
            },
            {
                icono:  "🏅",
                nombre: "Strava",
                desc:   "Registra actividad física con GPS: distancia, ritmo, frecuencia cardíaca. Permite crear grupos y retos entre estudiantes, añadiendo un componente de motivación social al seguimiento.",
                url:    "https://www.strava.com"
            }
        ],

        usoprofesor:       `El profesor crea un Google Form para el test de Cooper: los estudiantes
                            ingresan su nombre y el tiempo al finalizar la prueba. El profesor ve los
                            resultados en tiempo real en Sheets, compara con evaluaciones anteriores
                            y genera un gráfico de progreso grupal sin papel ni planillas físicas.`,

        aprendeestudiante: `El estudiante aprende a valorar su rendimiento con datos objetivos,
                            desarrolla hábitos de autoevaluación y comprende que el progreso
                            físico es un proceso continuo medible, comparable y mejorable
                            con constancia y método.`
    }

]; // fin TEMAS


/* =============================================
   2. GENERAR TARJETAS EN EL GRID
============================================= */
const grid = document.getElementById('grid');

TEMAS.forEach(tema => {
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('data-topic', tema.id);
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Ver módulo: ${tema.titulo}`);

    card.innerHTML = `
        <span class="card-icon">${tema.icono}</span>
        <div class="card-title">${tema.titulo}</div>
        <div class="card-sub">${tema.etiqueta}</div>
    `;

    card.addEventListener('click', () => abrirModal(tema));
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            abrirModal(tema);
        }
    });

    grid.appendChild(card);
});


/* =============================================
   3. LÓGICA DEL MODAL
============================================= */
const overlay = document.getElementById('overlay');
const modal   = document.getElementById('modal');

/**
 * Abre el modal con el contenido del tema, lo marca como visto
 * y actualiza la barra de progreso.
 * @param {Object} tema
 */
function abrirModal(tema) {

    /* Construir HTML de cada herramienta */
    const herramientasHTML = tema.herramientas.map(h => `
        <a class="tool-item" href="${h.url}" target="_blank" rel="noopener noreferrer">
            <span class="tool-item-icon">${h.icono}</span>
            <div class="tool-item-info">
                <h4>${h.nombre}</h4>
                <p>${h.desc}</p>
            </div>
            <span class="tool-item-link">Visitar ↗</span>
        </a>
    `).join('');

    /* Inyectar contenido completo en el modal */
    modal.innerHTML = `
        <div class="modal-header">
            <span class="modal-header-icon">${tema.icono}</span>
            <div class="modal-header-info">
                <h2 id="modalTitulo">${tema.titulo}</h2>
                <span class="tag tag-${tema.id}">${tema.etiqueta}</span>
            </div>
            <button class="btn-close" onclick="cerrarModal()" aria-label="Cerrar">✕</button>
        </div>

        <div class="modal-body">

            <div class="bloque">
                <div class="bloque-label">¿Qué es?</div>
                <p>${tema.resumen}</p>
            </div>

            <div class="bloque">
                <div class="bloque-label">Herramientas para explorar</div>
                <div class="tools-list">${herramientasHTML}</div>
            </div>

            <div class="bloque">
                <div class="bloque-label">Uso didáctico en Educación Física</div>
                <div class="didactico" style="border-left-color: ${tema.color}">
                    <div class="didactico-item">
                        <div class="didactico-label" style="color: ${tema.color}">El profesor</div>
                        <p>${tema.usoprofesor}</p>
                    </div>
                    <div class="didactico-item">
                        <div class="didactico-label" style="color: ${tema.color}">El estudiante aprende</div>
                        <p>${tema.aprendeestudiante}</p>
                    </div>
                </div>
            </div>

        </div>
    `;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra el modal y restaura el scroll de la página.
 */
function cerrarModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

/* Cerrar al hacer clic en el fondo del overlay */
overlay.addEventListener('click', e => {
    if (e.target === overlay) cerrarModal();
});

/* Cerrar con Escape */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') cerrarModal();
});


/* =============================================
   4. MODO OSCURO
   Persiste preferencia en localStorage con clave "tecnoef_dark"
============================================= */
const btnDark = document.getElementById('btnDark');

/** Aplica o quita el modo oscuro y sincroniza el botón */
function setDark(activo) {
    document.body.classList.toggle('dark', activo);
    btnDark.textContent = activo ? '☀️' : '🌙';
    btnDark.title = activo ? 'Modo claro' : 'Modo oscuro';
    try {
        localStorage.setItem('tecnoef_dark', activo ? '1' : '0');
    } catch { /* sin localStorage, no persiste */ }
}

/* Restaurar preferencia guardada al cargar */
const darkGuardado = localStorage.getItem('tecnoef_dark') === '1';
setDark(darkGuardado);

/* Toggle al hacer clic */
btnDark.addEventListener('click', () => {
    setDark(!document.body.classList.contains('dark'));
});
