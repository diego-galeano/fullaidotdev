export type Lang = 'en' | 'es';

export const siteUrl = 'https://fullai.dev';

export const homeUrl: Record<Lang, string> = {
    en: `${siteUrl}/`,
    es: `${siteUrl}/es/`,
};

export const homeMeta: Record<Lang, { title: string; description: string }> = {
    en: {
        title: 'Diego Galeano - Apps with AI assistants for your business | fullai.dev',
        description:
            'Diego Galeano, based in Buenos Aires. I build custom software with AI for businesses, start to finish: apps, assistants that answer from your information, and customer service on WhatsApp. Recent work: Sardegna.arg and AgendaSO.',
    },
    es: {
        title: 'Diego Galeano - Apps con asistentes de IA para tu negocio | fullai.dev',
        description:
            'Soy Diego Galeano, vivo en Buenos Aires. Construyo software a medida con IA para negocios, de punta a punta: apps, asistentes que responden con tu información y atención por WhatsApp. Trabajos recientes: Sardegna.arg y AgendaSO.',
    },
};

// Shown in the Services section and in the structured data for search engines
export const services: { name: Record<Lang, string>; description: Record<Lang, string> }[] = [
    {
        name: { en: "Understanding the problem", es: "Entender el problema" },
        description: {
            en: "I sit with the people who do the work and map how it's done today. That tells us what to build and where AI is worth it.",
            es: "Me siento con la gente que hace el trabajo y relevo cómo se hace hoy. De ahí sale qué construir y dónde la IA vale la pena.",
        },
    },
    {
        name: { en: "End-to-end systems", es: "Sistemas completos" },
        description: {
            en: "The app your customers use, the screen your team runs everything from, and the connection to the tools you already use. All built as one product.",
            es: "La app que usan tus clientes, la pantalla desde donde tu equipo maneja todo y la conexión con las herramientas que ya usás. Todo como un solo producto.",
        },
    },
    {
        name: { en: "Assistants that answer from your information", es: "Asistentes que responden con tu información" },
        description: {
            en: "An assistant that answers your customers' or your team's questions using only your information, and shows where each answer came from. When that isn't enough, the case goes to a person.",
            es: "Un asistente que contesta las preguntas de tus clientes o de tu equipo usando solo tu información, y muestra de dónde sacó cada respuesta. Cuando eso no alcanza, el caso pasa a una persona.",
        },
    },
    {
        name: { en: "Customer service on WhatsApp", es: "Atención por WhatsApp" },
        description: {
            en: "An assistant on your business's WhatsApp: your customers book, ask questions and get reminders there. They install nothing.",
            es: "Un asistente en el WhatsApp de tu negocio: tus clientes reservan, consultan y reciben recordatorios ahí. No instalan nada.",
        },
    },
    {
        name: { en: "Launch and handover", es: "Puesta en marcha y entrega" },
        description: {
            en: "I get it running with your people, improve it with real use, and leave your team everything they need to run it.",
            es: "Lo pongo a funcionar con tu gente, lo mejoro con el uso real y le dejo a tu equipo todo lo necesario para manejarlo.",
        },
    },
];

// schema.org data for search engines
export function structuredData(lang: Lang) {
    const t = (en: string, es: string) => (lang === 'es' ? es : en);
    const tagline = t('Custom software with AI', 'Software a medida con IA');

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': `${siteUrl}/#person`,
                name: 'Diego Galeano',
                jobTitle: 'AI Forward Deployed Engineer',
                url: siteUrl,
                email: 'hello@fullai.dev',
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Ciudad Autónoma de Buenos Aires',
                    addressCountry: 'AR',
                },
                worksFor: { '@id': `${siteUrl}/#organization` },
            },
            {
                '@type': 'Organization',
                '@id': `${siteUrl}/#organization`,
                name: 'fullai.dev',
                alternateName: 'Full AI Dev',
                url: siteUrl,
                logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png`, width: 800, height: 800 },
                image: `${siteUrl}/og-image.png`,
                description: homeMeta[lang].description,
                email: 'hello@fullai.dev',
                founder: { '@id': `${siteUrl}/#person` },
            },
            {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                url: siteUrl,
                name: 'fullai.dev',
                description: tagline,
                publisher: { '@id': `${siteUrl}/#organization` },
                inLanguage: ['en', 'es'],
            },
            {
                '@type': 'ProfessionalService',
                '@id': `${siteUrl}/#service`,
                name: `fullai.dev - ${tagline}`,
                url: homeUrl[lang],
                description: homeMeta[lang].description,
                parentOrganization: { '@id': `${siteUrl}/#organization` },
                areaServed: { '@type': 'Place', name: 'Worldwide' },
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: t('What I do', 'Qué hago'),
                    itemListElement: services.map((service) => ({
                        '@type': 'Offer',
                        itemOffered: {
                            '@type': 'Service',
                            name: service.name[lang],
                            description: service.description[lang],
                        },
                    })),
                },
            },
        ],
    };
}
