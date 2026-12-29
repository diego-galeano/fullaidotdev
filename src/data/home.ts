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

// Shown in the "How I work" section
export const principles: { name: Record<Lang, string>; description: Record<Lang, string> }[] = [
    {
        name: { en: 'Understanding the problem', es: 'Entender el problema' },
        description: {
            en: "I talk with the people who do the work and map how it's done today. That decides what to build, and what not to.",
            es: 'Hablo con la gente que hace el trabajo y relevo cómo se hace hoy. Eso define qué construir y qué no.',
        },
    },
    {
        name: { en: 'Experience and architecture together', es: 'Experiencia y arquitectura juntas' },
        description: {
            en: 'I design what the person sees, how the data moves and what happens when something fails, as one product.',
            es: 'Diseño lo que ve la persona, cómo se mueven los datos y qué pasa cuando algo falla, como un solo producto.',
        },
    },
    {
        name: { en: 'An AI agent or a fixed workflow', es: 'Un agente de IA o un flujo fijo' },
        description: {
            en: 'An agent fits open questions. Fixed steps fit what has to come out the same every time. In AgendaSO, guided flows take the booking and a read-only agent answers the open questions.',
            es: 'Un agente sirve para preguntas abiertas. Los pasos fijos, para lo que tiene que salir siempre igual. En AgendaSO, los flujos guiados toman el turno y un agente de solo lectura contesta las preguntas abiertas.',
        },
    },
    {
        name: { en: 'Designing for failure', es: 'Diseñar para los fallos' },
        description: {
            en: 'Retries, alarms and checks that have to pass before each release are part of the first design, not a later fix.',
            es: 'Los reintentos, las alarmas y los controles que hay que pasar antes de cada release son parte del primer diseño, no un arreglo posterior.',
        },
    },
    {
        name: { en: 'Cost to run', es: 'Costo de operación' },
        description: {
            en: 'I use serverless services, so the cost follows the usage, and put a limit on what the AI can spend.',
            es: 'Uso servicios serverless, así el costo acompaña al uso, y le pongo un límite a lo que puede gastar la IA.',
        },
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
