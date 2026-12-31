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
            'From problem to production: resilient, cost-aware software and AI systems on AWS. Based in Buenos Aires. Projects: Sardegna.arg and AgendaSO.',
    },
    es: {
        title: `Diego Galeano - ${jobTitle}`,
        description:
            'Del problema a producción: sistemas sólidos de software e IA en AWS, medidos en costo y preparados para escalar. Buenos Aires. Proyectos: Sardegna.arg y AgendaSO.',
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
        title: { en: 'How I build', es: 'Cómo construyo' },
        ordered: true,
        items: [
            {
                name: { en: 'Understand the business and its users', es: 'Entender el negocio y sus usuarios' },
                terms: 'Discovery · User persona',
                description: {
                    en: 'I start working with my clients to understand their business. Every business has a target audience, so we create a user persona together.',
                    es: 'Empiezo trabajando con mis clientes para entender su negocio. Cada negocio tiene su público, así que definimos juntos un user persona.',
                },
            },
            {
                name: { en: 'Build a spec and slice the work', es: 'Armar una spec y dividir en slices' },
                terms: 'Specs · Vertical slices · Async teamwork',
                description: {
                    en: 'Based on that work, I build a spec and slice the system to deliver small, working pieces early—clear enough for an async team to review without waiting on meetings.',
                    es: 'Con esa base armo una spec y divido el sistema en vertical slices para entregar partes funcionales desde el arranque, claras para revisar de forma asincrónica sin depender de reuniones.',
                },
            },
            {
                name: { en: 'Communicate throughout the process', es: 'Comunicación continua' },
                terms: 'Client feedback · Coding agents · CI/CD',
                description: {
                    en: 'I stay in close communication throughout the process to ensure what I build solves their problem, using tests, coding agents, and small automated releases.',
                    es: 'Hablo con mis clientes durante todo el proceso para asegurarme de que lo que construyo resuelva su problema, usando tests, coding agents y releases chicos con deploy automático.',
                },
            },
            {
                name: { en: 'Watch it once it is live', es: 'Monitoreo en producción' },
                terms: 'Retries · Monitoring · Alerts',
                description: {
                    en: 'When something fails in production, the system retries on its own and alerts me if it needs attention.',
                    es: 'Cuando algo falla en producción, el sistema hace retry automático y me envía un alert si requiere atención.',
                },
            },
        ],
    },
    {
        title: { en: 'How I decide', es: 'Cómo decido' },
        ordered: false,
        items: [
            {
                name: { en: 'Serverless that scales to zero, built with Go', es: 'Serverless que escala a cero, con Go' },
                terms: 'AWS Lambda · Autoscaling · Go · FinOps',
                description: {
                    en: 'I often choose serverless technology that scales automatically and drops to zero when idle. I use Go because it stands out for its minimal memory usage and fast cold start.',
                    es: 'Suelo elegir tecnología serverless con autoscaling que baja a cero cuando no hay uso. Uso Go porque destaca por su mínimo consumo de memoria y cold start rápido.',
                },
            },
            {
                name: { en: 'Design for businesses that change', es: 'Diseñar para negocios que cambian' },
                terms: 'DDD · TDD · Microservices · EDA · Hexagonal architecture',
                description: {
                    en: 'I apply DDD, TDD, microservices, EDA, and hexagonal architecture so new business rules fit cleanly without rewriting the core.',
                    es: 'Aplico DDD, TDD, microservices, EDA y hexagonal architecture para sumar nuevas reglas de negocio sin reescribir el core.',
                },
            },
            {
                name: { en: 'Help clients understand AI—and when to skip it', es: 'Cuándo usar IA y cuándo no' },
                terms: 'AI literacy · Agents · Trade-offs',
                description: {
                    en: "I help clients understand AI and when it's not worth using. I give them a sense for what AI really is, how these technologies work, what their strengths are, and what their limitations are.",
                    es: 'Ayudo a mis clientes a entender la IA y cuándo no conviene usarla. Les doy una idea clara de qué es realmente la IA, cómo funcionan estas tecnologías, cuáles son sus fortalezas y sus limitaciones.',
                },
            },
        ],
    },
];

// Shown in the "About me" section. Facts come from Diego's own bio
export const about: Text[] = [
    {
        en: 'I started in web development on the user-facing side—UX/UI, accessibility, and performance—and moved into full-stack, cloud, and AI engineering to understand how the whole system fits together.',
        es: 'Empecé en desarrollo web por el lado que ve el usuario—UX/UI, accesibilidad y performance—y seguí hacia full-stack, cloud y AI engineering para entender cómo encaja el sistema completo.',
    },
    {
        en: "The more I build, the clearer it becomes that the hardest part isn't choosing the technology. It's understanding the problem.",
        es: 'Con cada nuevo proyecto veo más claro que lo más difícil no es elegir la tecnología, sino entender el problema.',
    },
    {
        en: 'Alongside building software, I bring more than 20 years of teaching, conducting youth orchestras, and leading teams—work I continue today. Combining that leadership experience with asynchronous environments shapes how I collaborate: thinking analytically, resolving conflicts before they stall delivery, building resilience, and fostering creativity and curiosity around new technologies.',
        es: 'En paralelo al desarrollo de software, llevo más de 20 años dando clases, dirigiendo orquestas juveniles y liderando equipos, una tarea que continúo hoy. Esa experiencia de liderazgo, sumada al trabajo en entornos asincrónicos, define cómo colaboro: pensar con criterio analítico, destrabar conflictos antes de que frenen un proyecto, construir resiliencia y fomentar la creatividad y la curiosidad por nuevas tecnologías.',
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
