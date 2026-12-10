export const REPOSITORY_URL = "https://github.com/Carril-fol/nexto-api";

export const PREVIEW_ROWS = [
    { position: "Frontend Developer", company: "Empresa Norte", status: "interview", date: "12 oct" },
    { position: "Diseñador UX/UI", company: "Estudio Sur", status: "applied", date: "9 oct" },
    { position: "Full Stack Developer", company: "Grupo Este", status: "offer", date: "3 oct" },
    { position: "Analista de Datos", company: "Compañía Oeste", status: "rejected", date: "28 sep" },
] as const;

export const STEPS = [
    {
        number: "01",
        title: "Agregá la oferta",
        description: "Empresa, puesto y link.",
        content:
            "Cargá cada postulación en segundos, apenas aplicás. Nada se te pierde entre pestañas y mails.",
    },
    {
        number: "02",
        title: "Actualizá el estado",
        description: "De enviada a oferta.",
        content:
            "Marcá en qué etapa está cada proceso: enviada, entrevista, prueba técnica, rechazada u oferta.",
    },
    {
        number: "03",
        title: "Mirá tu progreso",
        description: "Todo de un vistazo.",
        content:
            "Sabé cuántas postulaciones tenés activas, cuáles esperan respuesta y dónde conviene hacer seguimiento.",
    },
];

// TODO: revisá que cada respuesta describa exactamente cómo funciona hoy la app.
export const QUESTIONS_AND_ANSWERS = [
    {
        question: "¿Es completamente gratis?",
        answer: "Sí. No hay planes pagos, límites de postulaciones ni funciones bloqueadas.",
    },
    {
        question: "¿Dónde se guardan mis datos?",
        answer: "En nuestra base de datos, asociados a tu cuenta. Solo vos podés verlos y no los compartimos con nadie.",
    },
    {
        question: "¿Puedo borrar mi cuenta?",
        answer: "Sí, desde Configuración. Se borran definitivamente tu cuenta, tus postulaciones con su historial de estados, tus entrevistas, tus curriculums (incluidos los archivos PDF) y la vinculación con Google. No se puede deshacer: si querés conservar tus postulaciones, exportalas a Excel antes.",
    },
    {
        question: "¿Se conecta con LinkedIn u otros portales?",
        answer: "Por ahora no. Las postulaciones se cargan a mano, con la empresa, el puesto y el link a la oferta.",
    },
    {
        question: "¿Puedo ver el código?",
        answer: "Sí, el proyecto es de código abierto bajo licencia MIT. Podés revisarlo, proponer cambios o hostearlo vos mismo.",
    },
];
