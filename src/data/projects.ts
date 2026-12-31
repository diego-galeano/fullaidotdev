import type { Lang } from './home';
import { agendasoDiagram, sardegnaDiagram, type DiagramSpec } from './diagrams';

type Text = Record<Lang, string>;

export interface ProjectPillar {
    index: string;
    name: Text;
    summary: Text;
}

export interface ProjectSpec {
    id: string;
    index: string;
    name: string;
    statusKind: 'live' | 'soon';
    statusLabel: Text;
    role: Text;
    shortSummary: Text;
    description: Text;
    points: Record<Lang, string[]>;
    screenshot: string;
    screenshotAlt: Text;
    url: string;
    domain: string;
    diagram: DiagramSpec;
    techDetails: {
        label: Text;
        value: Text;
    }[];
}

export const projectPillars: ProjectPillar[] = [
    {
        index: '01',
        name: { en: 'Design & CX', es: 'Diseño & CX' },
        summary: {
            en: 'Intuitive, frictionless, and consistent application design built around real customer experience—minimal steps and clear feedback.',
            es: 'Diseño intuitivo, consistente y sin fricción pensado desde la experiencia real del usuario: pocos pasos y feedback claro.',
        },
    },
    {
        index: '02',
        name: { en: 'Security', es: 'Seguridad' },
        summary: {
            en: 'Least-privilege boundaries, authenticated APIs, strict data isolation, AI guardrails, and keyless deployments.',
            es: 'Permisos mínimos, APIs autenticadas, aislamiento de datos, guardrails alrededor de la IA y deploys keyless.',
        },
    },
    {
        index: '03',
        name: { en: 'FinOps & Cost', es: 'FinOps & Costo' },
        summary: {
            en: "Cost treated as a design constraint—scale-to-zero compute, caching, pre-model caps, and ordinary code where AI isn't needed.",
            es: 'El costo como parte del diseño: compute que escala a cero, cache, topes antes del modelo y código tradicional donde la IA no aporta.',
        },
    },
    {
        index: '04',
        name: { en: 'Maintainability', es: 'Mantenibilidad' },
        summary: {
            en: 'Systems that can adapt to changing business needs without compromising the whole—clear boundaries, tests, and versioned infrastructure.',
            es: 'Sistemas que se adaptan a necesidades cambiantes del negocio sin comprometer el todo: límites claros, tests e infraestructura versionada.',
        },
    },
    {
        index: '05',
        name: { en: 'Automation', es: 'Automatización' },
        summary: {
            en: 'Automated test suites, evaluation gates, background retries, recovery flows, and CI/CD pipelines from commit to production.',
            es: 'Tests automáticos, eval gates, retries en background, flujos de recuperación y pipelines CI/CD hasta producción.',
        },
    },
    {
        index: '06',
        name: { en: 'Observability', es: 'Observabilidad' },
        summary: {
            en: 'Failure isolation, structured logs, smoke tests, and alerts so production issues surface before users have to report them.',
            es: 'Aislamiento de fallos, logs estructurados, smoke tests y alerts para detectar problemas antes de que lleguen al usuario.',
        },
    },
];

export const projects: ProjectSpec[] = [
    {
        id: 'sardegna',
        index: '01',
        name: 'Sardegna.arg',
        statusKind: 'live',
        statusLabel: {
            en: 'Up and running',
            es: 'En funcionamiento',
        },
        role: {
            en: 'Design and development',
            es: 'Diseño y desarrollo',
        },
        shortSummary: {
            en: 'Go · Lambda · Prompt-cached Bedrock LLM',
            es: 'Go · Lambda · LLM en Bedrock con prompt cache',
        },
        description: {
            en: 'A free app that guides Argentines with Sardinian roots through the move to Sardinia: citizenship, visas, paperwork and relocation, step by step. A project of the Sardinian community in Argentina, funded by the Regione Autonoma della Sardegna.',
            es: 'Una app gratuita que acompaña a argentinos con raíces sardas en la mudanza a Sardegna: ciudadanía, visas, papeles y traslado, paso a paso. Un proyecto de la comunidad sarda en Argentina, financiado por la Regione Autonoma della Sardegna.',
        },
        points: {
            en: [
                'Tino, an assistant that answers only from the information guide and shows which section each answer came from',
                'Every step links to the official source behind it',
                'When a case needs a person, it goes to the team for a consultation',
                'Spanish and Italian, installable on the phone',
            ],
            es: [
                'Tino, un asistente que responde solo con la guía informativa y muestra de qué sección salió cada respuesta',
                'Cada paso enlaza a la fuente oficial que lo respalda',
                'Cuando un caso necesita una persona, pasa al equipo para una consulta',
                'En español e italiano, instalable en el teléfono',
            ],
        },
        screenshot: '/work/sardegna.webp',
        screenshotAlt: {
            en: 'Sardegna.arg home page: De Argentina a Sardegna, paso a paso',
            es: 'Portada de Sardegna.arg: De Argentina a Sardegna, paso a paso',
        },
        url: 'https://sardegnaarg.com',
        domain: 'sardegnaarg.com',
        diagram: sardegnaDiagram,
        techDetails: [
            {
                label: { en: 'App', es: 'App' },
                value: {
                    en: 'React Native + Expo Router, in TypeScript. One codebase for iOS, Android and web, in Spanish and Italian.',
                    es: 'React Native + Expo Router, en TypeScript. Un solo código para iOS, Android y web, en español e italiano.',
                },
            },
            {
                label: { en: 'Backend', es: 'Backend' },
                value: {
                    en: 'Go microservices on AWS Lambda behind one API Gateway, with DynamoDB and Cognito.',
                    es: 'Microservices en Go sobre AWS Lambda detrás de un API Gateway, con DynamoDB y Cognito.',
                },
            },
            {
                label: { en: 'Tino', es: 'Tino' },
                value: {
                    en: 'Python agent (Strands) on Amazon Bedrock AgentCore. The full guide content travels in the cached prompt instead of behind a retriever, and each answer ends with its sources.',
                    es: 'Agent en Python (Strands) sobre Amazon Bedrock AgentCore. Todo el contenido de la guía viaja en prompt cache en vez de usar un retriever, y cada respuesta termina con sus fuentes.',
                },
            },
            {
                label: { en: 'Safeguards', es: 'Guardrails' },
                value: {
                    en: 'A Bedrock guardrail, and a 36-question evaluation in Spanish and Italian—checking rules from the information guide, verdict refusals, prompt injections, and consultation hand-offs—that has to pass before each release.',
                    es: 'Un Bedrock Guardrail y un eval de 36 preguntas en español e italiano—reglas de la guía informativa, rechazo de veredictos, prompt injections y handoffs a consulta—que tiene que pasar antes de cada release.',
                },
            },
            {
                label: { en: 'Cost', es: 'Costo' },
                value: {
                    en: 'Prompt caching avoids paying for the full guide content on every request, and the Go proxy enforces a daily per-user limit before calling the model.',
                    es: 'Prompt caching evita pagar todo el contenido de la guía en cada request, y el proxy en Go aplica un límite diario por usuario antes de llamar al modelo.',
                },
            },
            {
                label: { en: 'Admin', es: 'Admin' },
                value: {
                    en: 'Next.js (App Router) on AWS Amplify.',
                    es: 'Next.js (App Router) sobre AWS Amplify.',
                },
            },
            {
                label: { en: 'Infrastructure', es: 'Infraestructura' },
                value: {
                    en: 'AWS CDK in TypeScript. GitHub Actions with keyless deploys through OIDC.',
                    es: 'AWS CDK en TypeScript. GitHub Actions con deploys keyless vía OIDC.',
                },
            },
        ],
    },
    {
        id: 'agendaso',
        index: '02',
        name: 'AgendaSO',
        statusKind: 'soon',
        statusLabel: {
            en: 'Launching soon',
            es: 'Próximamente',
        },
        role: {
            en: 'Product & development',
            es: 'Producto y desarrollo',
        },
        shortSummary: {
            en: 'WhatsApp · SQS · DynamoDB Transactions · Isolated AI',
            es: 'WhatsApp · SQS · DynamoDB Transactions · Read-only AI',
        },
        description: {
            en: 'A booking system that lives in WhatsApp, for small service businesses: barbers, clinics, vets, studios. The customer writes to the business number and the bot takes it from there.',
            es: 'Un sistema de turnos que vive en WhatsApp, para negocios de servicios: barberías, consultorios, veterinarias, estudios. El cliente le escribe al número del negocio y el bot se encarga del resto.',
        },
        points: {
            en: [
                "The bot offers free slots from the business's calendar and services, and confirms on the spot",
                'Automatic reminders with confirm and reschedule buttons',
                'One panel for the whole calendar',
                'Adapts its wording to each trade. Customers install nothing',
            ],
            es: [
                'El bot ofrece horarios libres según la agenda y los servicios del negocio, y confirma al instante',
                'Recordatorios automáticos con botones para confirmar o reprogramar',
                'Un panel para toda la agenda',
                'Adapta el vocabulario a cada rubro. El cliente no instala nada',
            ],
        },
        screenshot: '/work/agendaso.webp',
        screenshotAlt: {
            en: 'AgendaSO landing page showing WhatsApp booking flow and confirmation',
            es: 'Portada de AgendaSO mostrando el flujo y confirmación de turnos por WhatsApp',
        },
        url: 'https://agendaso.com',
        domain: 'agendaso.com',
        diagram: agendasoDiagram,
        techDetails: [
            {
                label: { en: 'Dashboard', es: 'Panel' },
                value: {
                    en: 'Next.js 16 + React 19, installable (PWA), on AWS Amplify, with Cognito sign-in.',
                    es: 'Next.js 16 + React 19, instalable (PWA), sobre AWS Amplify, con login de Cognito.',
                },
            },
            {
                label: { en: 'Backend', es: 'Backend' },
                value: {
                    en: 'Go on AWS Lambda behind API Gateway. Multi-tenant: every query is scoped to one business.',
                    es: 'Go sobre AWS Lambda detrás de API Gateway. Multi-tenant: cada consulta queda acotada a un negocio.',
                },
            },
            {
                label: { en: 'Data', es: 'Datos' },
                value: {
                    en: "DynamoDB single-table design, with indexes for the calendar by date and for finding a customer by phone number. Bookings are written in transactions, so two people can't take the same slot.",
                    es: 'DynamoDB single-table design, con GSIs para la agenda por fecha y búsqueda por teléfono. Los turnos se escriben en transactions para evitar que dos personas tomen el mismo horario.',
                },
            },
            {
                label: { en: 'WhatsApp', es: 'WhatsApp' },
                value: {
                    en: 'Python on Lambda, with guided conversation flows. Open questions go to a read-only agent (Strands on Bedrock AgentCore) that holds no booking or database credentials.',
                    es: 'Python sobre Lambda con flows guiados. Las preguntas abiertas van a un agent read-only (Strands sobre Bedrock AgentCore), sin credenciales de turnos ni de base de datos.',
                },
            },
            {
                label: { en: 'Events', es: 'Eventos' },
                value: {
                    en: "SQS queues keep each conversation in order, retry failures and set aside messages that keep failing. Step Functions runs the reminders for each booking. An outbox recovers notifications that didn't go out.",
                    es: 'SQS queues mantienen el orden por conversación, hacen retries y mandan a una dead-letter queue (DLQ) los mensajes que siguen fallando. Step Functions orquesta los recordatorios de cada turno y un outbox pattern recupera notificaciones pendientes.',
                },
            },
            {
                label: { en: 'Infrastructure', es: 'Infraestructura' },
                value: {
                    en: 'AWS CDK in TypeScript. GitHub Actions with quality checks, a staging environment and API smoke tests.',
                    es: 'AWS CDK en TypeScript. GitHub Actions con quality gates, un entorno de staging y smoke tests de la API.',
                },
            },
        ],
    },
];
