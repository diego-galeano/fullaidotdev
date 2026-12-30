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
                    en: 'Before choosing any technology, I find out who will use it, what they need to get done and what they want to solve. From there I design screens that need no explanation.',
                    es: 'Antes de elegir una tecnología, averiguo quién la va a usar, qué necesita hacer y qué le interesa resolver. Con eso diseño pantallas que se entienden sin explicación.',
                },
            },
            {
                name: { en: 'Choose the tool for the problem', es: 'Elegir la herramienta según el problema' },
                terms: 'Trade-offs · Serverless · Autoscaling · Go',
                description: {
                    en: 'It is hard to know how many people will use a product, so I often choose serverless: AWS Lambda scales automatically and drops to zero when nobody is there. In exchange, the first response is a little slower, the cold start. That is why I use Go, which starts fast. If use were high and steady, I would compare it with an always-on server.',
                    es: 'Es difícil saber cuánta gente va a usar un producto, por eso suelo elegir serverless: AWS Lambda escala de forma automática y baja a cero cuando no hay nadie. A cambio, la primera respuesta tarda un poco más, el cold start. Por eso uso Go, que arranca rápido. Con un uso alto y parejo, lo compararía con un servidor siempre prendido.',
                },
            },
            {
                name: { en: 'Design for a business that changes', es: 'Diseñar para que el negocio cambie' },
                terms: 'Microservices · Event-driven · Distributed systems',
                description: {
                    en: "I separate the parts that change for different reasons and connect them with events. If invoicing is needed tomorrow, it can be added without touching the rest. I don't split everything from the start, because every new part also has to be maintained.",
                    es: 'Separo las partes que cambian por motivos distintos y las conecto con eventos. Si mañana hace falta sumar facturación, se agrega sin tocar lo demás. No separo todo desde el principio, porque cada parte nueva también hay que mantenerla.',
                },
            },
            {
                name: { en: 'Treat cost as part of the design', es: 'Pensar el costo desde el diseño' },
                terms: 'FinOps · Pay-as-you-go',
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
                    es: 'Escribo las specs antes que el código: qué tiene que hacer el sistema, con las mismas palabras que usa el negocio.',
                },
            },
            {
                name: { en: 'Build with AI agents', es: 'Construir con agentes de IA' },
                terms: 'Coding agents · TDD',
                description: {
                    en: 'The tests come first and define what "working" means. AI agents help write the code, and I review it and answer for it.',
                    es: 'Primero van los tests, que definen qué significa que algo funcione. Los agentes de IA ayudan a escribir el código, y yo lo reviso y respondo por él.',
                },
            },
            {
                name: { en: 'Release in small steps', es: 'Hacer releases chicos' },
                terms: 'CI/CD',
                description: {
                    en: 'Every change is tested and published automatically, so improvements arrive often and problems are easier to find.',
                    es: 'Cada cambio pasa por los tests y el deploy es automático. Así las mejoras llegan seguido y los problemas son más fáciles de encontrar.',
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

// Shown in the "About me" section. Facts come from Diego's own bio
export const about: Text[] = [
    {
        en: 'I started with web development in 2020, on the side the user sees: UX/UI, accessibility and performance. Then I wanted to understand the whole system, and that took me to full-stack, cloud and, more recently, AI engineering.',
        es: 'Empecé con el desarrollo web en 2020, por el lado que ve el usuario: UX/UI, accesibilidad y performance. Después quise entender el sistema completo, y eso me llevó a full-stack, cloud y, más recientemente, AI engineering.',
    },
    {
        en: "The more I build, the more I see that the hardest part isn't choosing the technology. It's understanding the problem.",
        es: 'Cuanto más construyo, más veo que lo más difícil no es elegir la tecnología. Es entender el problema.',
    },
    {
        en: 'Before software, I taught music and conducted youth orchestras.',
        es: 'Antes del software, di clases de música y dirigí orquestas juveniles.',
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
