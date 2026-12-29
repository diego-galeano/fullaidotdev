export type Lang = 'en' | 'es';

export const siteUrl = 'https://fullai.dev';

export const homeUrl: Record<Lang, string> = {
    en: `${siteUrl}/`,
    es: `${siteUrl}/es/`,
};

// Same in both languages: it is how the role is searched for
export const jobTitle = 'Product-Minded Full-Stack & AI Engineer';

export const homeMeta: Record<Lang, { title: string; description: string }> = {
    en: {
        title: `Diego Galeano - ${jobTitle}`,
        description:
            'I build AI products end to end, from understanding the problem to running them on AWS. Based in Buenos Aires. Projects: Sardegna.arg and AgendaSO.',
    },
    es: {
        title: `Diego Galeano - ${jobTitle}`,
        description:
            'Construyo productos con IA de punta a punta, desde entender el problema hasta operarlos en AWS. Vivo en Buenos Aires. Proyectos: Sardegna.arg y AgendaSO.',
    },
};

type Text = Record<Lang, string>;

// Shown in the "How I work" section. Plain words in the description, technical terms in `terms`
export const howIWork: {
    title: Text;
    ordered: boolean;
    items: { name: Text; terms: string; description: Text }[];
}[] = [
    {
        title: { en: 'How I decide', es: 'Cómo decido' },
        ordered: false,
        items: [
            {
                name: { en: 'Start with the user', es: 'Empezar por el usuario' },
                terms: 'UX/UI · Discovery',
                description: {
                    en: 'Before choosing any technology, I find out who will use it, what they need to get done and where they get stuck today. If a screen needs a manual, I redesign it.',
                    es: 'Antes de elegir una tecnología, averiguo quién la va a usar, qué necesita hacer y dónde se traba hoy. Si una pantalla necesita un manual, la rediseño.',
                },
            },
            {
                name: { en: 'Choose the tool for the problem', es: 'Elegir la herramienta según el problema' },
                terms: 'Trade-offs',
                description: {
                    en: 'Every technology is good at something and costs you something else. I often use Go for APIs because it starts fast and uses little memory, and Python for AI because most AI tools support it first. If the problem changes, so does the choice.',
                    es: 'Toda tecnología es buena para algo y tiene su costo en otra cosa. Suelo usar Go para las APIs porque arranca rápido y usa poca memoria, y Python para la IA porque la mayoría de las herramientas salen primero ahí. Si cambia el problema, cambia la elección.',
                },
            },
            {
                name: { en: 'Treat cost as part of the design', es: 'Pensar el costo desde el diseño' },
                terms: 'FinOps · Serverless',
                description: {
                    en: 'I estimate what a system will cost before building it, and prefer services that charge for what you use. If few people use it one month, the bill should show it.',
                    es: 'Estimo cuánto va a costar un sistema antes de construirlo y prefiero servicios que cobran por lo que se usa. Si un mes lo usa poca gente, se tiene que notar en la factura.',
                },
            },
            {
                name: { en: 'Use AI where it helps', es: 'Usar IA donde ayuda' },
                terms: 'Agents · Workflows',
                description: {
                    en: 'AI is good with open questions and messy text. When the result must be the same every time, ordinary code is cheaper and safer.',
                    es: 'La IA es buena con preguntas abiertas y textos desordenados. Cuando el resultado tiene que ser siempre el mismo, el código común es más barato y más seguro.',
                },
            },
        ],
    },
    {
        title: { en: 'How I build', es: 'Cómo construyo' },
        ordered: true,
        items: [
            {
                name: { en: 'Research the business and the options', es: 'Investigar el negocio y las opciones' },
                terms: 'Parallel.ai · Perplexity',
                description: {
                    en: 'I use AI research agents to understand the business I\'m going to work with and to compare technical options. I check their sources before deciding.',
                    es: 'Uso agentes de investigación con IA para entender el negocio con el que voy a trabajar y para comparar opciones técnicas. Reviso las fuentes antes de decidir.',
                },
            },
            {
                name: { en: 'Write it down first', es: 'Escribirlo primero' },
                terms: 'Specs · Domain-Driven Design',
                description: {
                    en: 'I describe what the system must do before any code exists, using the same words the business uses.',
                    es: 'Describo qué tiene que hacer el sistema antes de que exista el código, con las mismas palabras que usa el negocio.',
                },
            },
            {
                name: { en: 'Build with AI agents', es: 'Construir con agentes de IA' },
                terms: 'Coding agents · TDD',
                description: {
                    en: 'The tests come first and define what "working" means. AI agents help write the code, and I review it and answer for it.',
                    es: 'Primero van las pruebas, que definen qué significa que algo funcione. Los agentes de IA ayudan a escribir el código, y yo lo reviso y respondo por él.',
                },
            },
            {
                name: { en: 'Connect the parts through events', es: 'Conectar las partes con eventos' },
                terms: 'Event-driven architecture',
                description: {
                    en: 'When someone places an order, the email, the stock and the report each react on their own. If one fails, the others carry on.',
                    es: 'Cuando alguien hace un pedido, el correo, el stock y el reporte reaccionan cada uno por su cuenta. Si uno falla, los demás siguen.',
                },
            },
            {
                name: { en: 'Release in small steps', es: 'Publicar de a poco' },
                terms: 'CI/CD',
                description: {
                    en: 'Every change is tested and published automatically, so improvements arrive often and problems are easier to find.',
                    es: 'Cada cambio se prueba y se publica de forma automática. Así las mejoras llegan seguido y los problemas son más fáciles de encontrar.',
                },
            },
            {
                name: { en: 'Watch it once it is live', es: 'Seguirlo cuando ya está en uso' },
                terms: 'Monitoring · Alerts',
                description: {
                    en: 'Things will fail at some point. The system retries on its own, and if that is not enough, an alert tells me so I can look into it.',
                    es: 'En algún momento algo va a fallar. El sistema reintenta solo y, si no alcanza, me llega una alerta para que lo revise.',
                },
            },
        ],
    },
];

// schema.org data for search engines
export function structuredData(lang: Lang) {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'ProfilePage',
                '@id': `${homeUrl[lang]}#page`,
                url: homeUrl[lang],
                name: homeMeta[lang].title,
                description: homeMeta[lang].description,
                inLanguage: lang,
                isPartOf: { '@id': `${siteUrl}/#website` },
                mainEntity: { '@id': `${siteUrl}/#person` },
            },
            {
                '@type': 'Person',
                '@id': `${siteUrl}/#person`,
                name: 'Diego Galeano',
                jobTitle,
                description: homeMeta[lang].description,
                url: `${siteUrl}/`,
                email: 'hello@fullai.dev',
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Ciudad Autónoma de Buenos Aires',
                    addressCountry: 'AR',
                },
                knowsAbout: ['AWS Serverless', 'Agentic Systems', 'Distributed Systems'],
            },
            {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                url: `${siteUrl}/`,
                name: 'fullai.dev',
                publisher: { '@id': `${siteUrl}/#person` },
                inLanguage: ['en', 'es'],
            },
        ],
    };
}
