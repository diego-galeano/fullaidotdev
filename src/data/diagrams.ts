import type { Lang } from './home';

type Text = Record<Lang, string>;

export type NodeTone = 'default' | 'ai' | 'guard' | 'data';

export interface DiagramNode {
    id: string;
    label: Text;
    tech: string;
    summary: Text;
    rationale: Text;
    tone?: NodeTone;
}

export interface DiagramLane {
    id: string;
    step: string;
    title: Text;
    nodes: DiagramNode[];
}

export interface DiagramView {
    id: string;
    label: Text;
    activeNodes: string[];
    title: Text;
    description: Text;
}

export interface DiagramSpec {
    id: string;
    title: Text;
    views: DiagramView[];
    lanes: DiagramLane[];
    pipelineLabel: Text;
    pipeline: DiagramNode[];
}

export const sardegnaDiagram: DiagramSpec = {
    id: 'sardegna',
    title: {
        en: 'System architecture & request flow',
        es: 'Architecture y request flow',
    },
    views: [
        {
            id: 'overview',
            label: { en: 'Full system', es: 'Sistema completo' },
            activeNodes: [
                's-expo',
                's-admin',
                's-apigw',
                's-go',
                's-dynamo',
                's-cap',
                's-guardrail',
                's-strands',
                's-llm',
                's-human',
                's-eval',
                's-oidc',
                's-cdk',
            ],
            title: {
                en: 'Why this shape',
                es: 'Por qué esta arquitectura',
            },
            description: {
                en: 'One mobile/web codebase talks to Go microservices on Lambda. Tino skips vector retrieval and keeps the full guide content in a cached prompt behind a daily per-person cap and a Bedrock guardrail.',
                es: 'Un solo codebase mobile y web habla con microservices en Go sobre Lambda. Tino evita un retriever y lleva todo el contenido de la guía en prompt cache detrás de un tope diario por persona y un Bedrock Guardrail.',
            },
        },
        {
            id: 'tino',
            label: { en: 'Ask Tino flow', es: 'Flow de Tino' },
            activeNodes: [
                's-expo',
                's-apigw',
                's-go',
                's-cap',
                's-guardrail',
                's-strands',
                's-llm',
                's-human',
            ],
            title: {
                en: 'Grounded answers without a vector retriever',
                es: 'Respuestas con fuentes sin vector retriever',
            },
            description: {
                en: 'The guide content fits in context, so all of it travels in the model’s cached prompt. Every answer names the exact guide sections it came from—or routes to the human team when a case needs a consultation.',
                es: 'El contenido de la guía entra en contexto, así que viaja completo en el prompt cache del modelo. Cada respuesta indica de qué secciones salió o hace handoff al equipo cuando un caso necesita consulta.',
            },
        },
        {
            id: 'cost-eval',
            label: { en: 'Cost & quality gate', es: 'Costo y quality gate' },
            activeNodes: ['s-go', 's-dynamo', 's-cap', 's-guardrail', 's-llm', 's-eval', 's-oidc', 's-cdk'],
            title: {
                en: 'Bounded cost and pre-release evals',
                es: 'Costo acotado y evals antes del release',
            },
            description: {
                en: 'A daily per-user cap in DynamoDB is checked before calling the model, prompt caching avoids paying for the full guide content on each turn, and a 36-question eval must pass before GitHub Actions deploys via keyless OIDC.',
                es: 'Se chequea un tope diario por persona en DynamoDB antes de llamar al modelo, el prompt cache evita pagar todo el contenido de la guía en cada request y un eval de 36 preguntas valida cada deploy vía OIDC sin credenciales estáticas.',
            },
        },
    ],
    lanes: [
        {
            id: 'clients',
            step: '01',
            title: { en: 'Clients', es: 'Clients' },
            nodes: [
                {
                    id: 's-expo',
                    label: { en: 'Mobile & Web App', es: 'App Mobile & Web' },
                    tech: 'React Native · Expo Router · TS',
                    summary: {
                        en: 'Single codebase for iOS, Android, and installable web in Spanish and Italian.',
                        es: 'Un solo codebase para iOS, Android y web instalable, en español e italiano.',
                    },
                    rationale: {
                        en: 'Avoids maintaining three separate frontends for a community project while supporting phone installation.',
                        es: 'Evita mantener tres frontends distintos para un proyecto comunitario y permite instalarla en el teléfono.',
                    },
                },
                {
                    id: 's-admin',
                    label: { en: 'Admin Panel', es: 'Admin Panel' },
                    tech: 'Next.js App Router · AWS Amplify',
                    summary: {
                        en: 'Internal interface for managing guide content and consultation requests.',
                        es: 'Panel interno para administrar el contenido de la guía y las solicitudes de consulta.',
                    },
                    rationale: {
                        en: 'Decoupled from the public mobile/web app so team workflows iterate independently.',
                        es: 'Separado de la app pública para iterar los workflows internos por separado.',
                    },
                },
            ],
        },
        {
            id: 'edge',
            step: '02',
            title: { en: 'Edge & API', es: 'Edge & API' },
            nodes: [
                {
                    id: 's-apigw',
                    label: { en: 'Gateway & Auth', es: 'Gateway & Auth' },
                    tech: 'API Gateway · Cognito',
                    summary: {
                        en: 'Single entry point authenticating users and routing requests to Go services.',
                        es: 'Entry point único que autentica usuarios y rutea requests a los services en Go.',
                    },
                    rationale: {
                        en: 'Centralizes JWT verification and rate/identity context before any compute runs.',
                        es: 'Centraliza la validación de JWT y la identidad antes de invocar cualquier Lambda.',
                    },
                },
                {
                    id: 's-go',
                    label: { en: 'Go Microservices', es: 'Go Microservices' },
                    tech: 'Go · AWS Lambda',
                    summary: {
                        en: 'Serverless backend handling guide content endpoints, user state, and consultation requests.',
                        es: 'Backend serverless para endpoints del contenido de la guía, estado de usuarios y pedidos de consulta.',
                    },
                    rationale: {
                        en: 'Lambda scales to zero when idle; compiled Go binaries keep cold starts fast for interactive requests.',
                        es: 'Lambda baja a cero sin tráfico y los binarios en Go mantienen cold starts rápidos.',
                    },
                },
                {
                    id: 's-dynamo',
                    label: { en: 'Application State', es: 'Application State' },
                    tech: 'Amazon DynamoDB',
                    summary: {
                        en: 'Stores user profiles, daily message counters, and consultation handoffs.',
                        es: 'Guarda perfiles, contadores diarios de uso y handoffs a consulta.',
                    },
                    rationale: {
                        en: 'Predictable single-digit millisecond reads for quota checks with pay-per-request pricing.',
                        es: 'Reads de pocos milisegundos para chequear topes diarios con pricing pay-per-request.',
                    },
                    tone: 'data',
                },
            ],
        },
        {
            id: 'ai',
            step: '03',
            title: { en: 'Tino Safeguards & Agent', es: 'Guardrails & Tino Agent' },
            nodes: [
                {
                    id: 's-cap',
                    label: { en: 'Daily Cap Check', es: 'Daily Cap Check' },
                    tech: 'Pre-model Lambda Guard',
                    summary: {
                        en: 'Enforces a daily per-user limit in the Go proxy before calling Bedrock.',
                        es: 'El proxy en Go aplica un límite diario por usuario antes de llamar a Bedrock.',
                    },
                    rationale: {
                        en: 'Hard cost boundary for a free public app—abuse stops before token spend occurs.',
                        es: 'Límite duro de costo para una app gratuita: corta el exceso antes de consumir tokens.',
                    },
                    tone: 'guard',
                },
                {
                    id: 's-guardrail',
                    label: { en: 'Bedrock Guardrail', es: 'Bedrock Guardrail' },
                    tech: 'Amazon Bedrock Guardrails',
                    summary: {
                        en: 'Enforces topic boundaries and safety policies on inputs and model outputs.',
                        es: 'Aplica topic boundaries y políticas de seguridad sobre inputs y outputs del modelo.',
                    },
                    rationale: {
                        en: 'Keeps Tino scoped to Sardinian relocation topics instead of acting as a general chatbot.',
                        es: 'Mantiene a Tino acotado a la mudanza a Sardegna en vez de responder como un chatbot general.',
                    },
                    tone: 'guard',
                },
                {
                    id: 's-strands',
                    label: { en: 'Tino Agent', es: 'Tino Agent' },
                    tech: 'Python · Strands · Bedrock AgentCore',
                    summary: {
                        en: 'Runs the grounded conversation loop and formats section citations.',
                        es: 'Corre el loop conversacional grounded y formatea las citations por sección.',
                    },
                    rationale: {
                        en: 'Python + Strands fits agent orchestration cleanly while Go handles fast CRUD endpoints.',
                        es: 'Python con Strands resuelve limpio el orchestration del agent mientras Go atiende los endpoints CRUD.',
                    },
                    tone: 'ai',
                },
            ],
        },
        {
            id: 'grounding',
            step: '04',
            title: { en: 'Grounding & Handoff', es: 'Grounding & Handoff' },
            nodes: [
                {
                    id: 's-llm',
                    label: { en: 'Bedrock LLM + Prompt Cache', es: 'Bedrock LLM + Prompt Cache' },
                    tech: 'Cached Guide Content · Source Citations',
                    summary: {
                        en: 'Holds the complete guide content in the cached prompt and ends every reply with exact sections.',
                        es: 'Lleva todo el contenido de la guía en prompt cache y cierra cada respuesta citando las secciones.',
                    },
                    rationale: {
                        en: 'Skipping a vector retriever avoids missing context across chunks and cuts repeated input-token cost.',
                        es: 'Evitar un retriever elimina cortes de contexto entre chunks y reduce el costo repetido de input tokens.',
                    },
                    tone: 'ai',
                },
                {
                    id: 's-human',
                    label: { en: 'Human Consultation', es: 'Handoff al Equipo' },
                    tech: 'Structured Escalation',
                    summary: {
                        en: 'Passes complex personal citizenship or visa cases straight to the team.',
                        es: 'Deriva los casos particulares de ciudadanía o visas directo al equipo.',
                    },
                    rationale: {
                        en: 'AI guides standard rules; people handle edge cases that carry legal consequences.',
                        es: 'La IA orienta sobre reglas generales; el equipo atiende los edge cases.',
                    },
                },
            ],
        },
    ],
    pipelineLabel: {
        en: 'Verification & deployment pipeline',
        es: 'Pipeline de evals y deploy',
    },
    pipeline: [
        {
            id: 's-eval',
            label: { en: '36-Question Eval', es: '36-Question Eval' },
            tech: 'Pre-release Regression Gate',
            summary: {
                en: 'Automated 36-case suite (ES & IT) checking grounding against the guide content, verdict refusals, prompt injections, and hand-offs before release.',
                es: 'Suite automática de 36 casos (ES e IT) que valida grounding en el contenido de la guía, rechazo de veredictos, prompt injections y handoffs antes de cada release.',
            },
            rationale: {
                en: 'Prevents prompt or model updates from silently breaking grounding or citations.',
                es: 'Evita que cambios de prompt o de modelo rompan el grounding o las citations.',
            },
            tone: 'guard',
        },
        {
            id: 's-oidc',
            label: { en: 'Keyless CI/CD', es: 'Keyless CI/CD' },
            tech: 'GitHub Actions · AWS OIDC',
            summary: {
                en: 'Deploys using short-lived federated tokens with zero stored AWS keys.',
                es: 'Hace deploy con tokens temporales vía OIDC, sin guardar credenciales estáticas de AWS.',
            },
            rationale: {
                en: 'Eliminates long-lived IAM secrets in CI.',
                es: 'Elimina secrets permanentes de IAM en CI.',
            },
        },
        {
            id: 's-cdk',
            label: { en: 'Infrastructure as Code', es: 'Infrastructure as Code' },
            tech: 'AWS CDK (TypeScript)',
            summary: {
                en: 'Defines Lambda, API Gateway, DynamoDB, Cognito, and AgentCore stacks reproducibly.',
                es: 'Define en código los stacks de Lambda, API Gateway, DynamoDB, Cognito y AgentCore.',
            },
            rationale: {
                en: 'Versioned infrastructure keeps environments consistent and auditable.',
                es: 'La IaC versionada mantiene los environments consistentes y auditables.',
            },
        },
    ],
};

export const agendasoDiagram: DiagramSpec = {
    id: 'agendaso',
    title: {
        en: 'Event-driven booking & AI isolation',
        es: 'Turnos event-driven y AI isolation',
    },
    views: [
        {
            id: 'overview',
            label: { en: 'Full system', es: 'Sistema completo' },
            activeNodes: [
                'a-wa',
                'a-pwa',
                'a-sqs',
                'a-flow',
                'a-agent',
                'a-go',
                'a-dynamo',
                'a-step',
                'a-gates',
                'a-staging',
                'a-cdk',
            ],
            title: {
                en: 'Deterministic core, isolated AI',
                es: 'Core determinístico, IA aislada',
            },
            description: {
                en: 'WhatsApp traffic enters ordered SQS queues. Guided Python flows and Go transactions own booking correctness; the Strands agent answers open questions in read-only mode without database or booking credentials.',
                es: 'El tráfico de WhatsApp entra por SQS queues ordenadas. Flows guiados en Python y transactions en Go aseguran cada turno; el Strands agent responde dudas abiertas en modo read-only, sin credenciales de DB ni de reservas.',
            },
        },
        {
            id: 'booking',
            label: { en: 'Safe booking flow', es: 'Reserva segura' },
            activeNodes: ['a-wa', 'a-sqs', 'a-flow', 'a-go', 'a-dynamo', 'a-pwa'],
            title: {
                en: 'Zero double-booking under concurrent chats',
                es: 'Cero doble reserva ante chats concurrentes',
            },
            description: {
                en: 'SQS serializes each conversation in order. Guided flows validate free slots and call the multi-tenant Go API, which writes bookings inside DynamoDB transactions so two customers cannot claim the same slot.',
                es: 'SQS serializa cada conversación en orden. Los flows guiados validan horarios libres y llaman a la API multi-tenant en Go, que escribe turnos en DynamoDB transactions para evitar dobles reservas.',
            },
        },
        {
            id: 'isolation',
            label: { en: 'Read-only AI isolation', es: 'IA aislada (read-only)' },
            activeNodes: ['a-wa', 'a-sqs', 'a-flow', 'a-agent'],
            title: {
                en: 'Why the LLM holds zero write credentials',
                es: 'Por qué el LLM no tiene permisos de escritura',
            },
            description: {
                en: 'Only open-ended questions route to the Strands agent on Bedrock AgentCore. Because it holds no booking or database credentials, an LLM mistake can never alter a schedule or leak another business’s data.',
                es: 'Solo las preguntas abiertas rutean al Strands agent en Bedrock AgentCore. Al no tener credenciales de reservas ni de DB, un error del modelo nunca puede alterar una agenda ni filtrar datos de otro negocio.',
            },
        },
        {
            id: 'reliability',
            label: { en: 'Reminders & outbox', es: 'Recordatorios y outbox' },
            activeNodes: ['a-dynamo', 'a-step', 'a-sqs', 'a-wa', 'a-gates', 'a-staging', 'a-cdk'],
            title: {
                en: 'Recovering failures automatically',
                es: 'Recuperación automática ante fallos',
            },
            description: {
                en: 'Step Functions schedules automatic confirm/reschedule reminders per booking, an outbox pattern recovers missed notifications, and SQS dead-letter queues isolate messages that keep failing.',
                es: 'Step Functions programa recordatorios con botones para confirmar o reprogramar, un outbox pattern recupera notificaciones fallidas y una dead-letter queue (DLQ) aísla mensajes que siguen fallando.',
            },
        },
    ],
    lanes: [
        {
            id: 'channels',
            step: '01',
            title: { en: 'Channels', es: 'Canales' },
            nodes: [
                {
                    id: 'a-wa',
                    label: { en: 'WhatsApp Conversation', es: 'Chat en WhatsApp' },
                    tech: 'Zero customer install · Trade-adapted copy',
                    summary: {
                        en: 'Customers message the business number directly to book, confirm, or reschedule.',
                        es: 'El cliente escribe al número del negocio para reservar, confirmar o reprogramar.',
                    },
                    rationale: {
                        en: 'Removing app downloads removes friction for local barbers, clinics, vets, and studios.',
                        es: 'Evitar descargas saca fricción para barberías, consultorios, veterinarias y estudios.',
                    },
                },
                {
                    id: 'a-pwa',
                    label: { en: 'Owner Dashboard PWA', es: 'Dashboard PWA' },
                    tech: 'Next.js 16 · React 19 · Amplify · Cognito',
                    summary: {
                        en: 'Installable calendar control panel where businesses manage slots and services.',
                        es: 'Panel instalable donde cada negocio gestiona su agenda y sus servicios.',
                    },
                    rationale: {
                        en: 'Single calendar view gives owners manual control alongside automated WhatsApp bookings.',
                        es: 'Un solo panel le da al dueño control manual junto a los turnos por WhatsApp.',
                    },
                },
            ],
        },
        {
            id: 'ingress',
            step: '02',
            title: { en: 'Ordered Ingress', es: 'Queue & Ingesta' },
            nodes: [
                {
                    id: 'a-sqs',
                    label: { en: 'SQS Queues + DLQ', es: 'SQS Queues + DLQ' },
                    tech: 'Ordering · Retries · Dead-Letter Queue',
                    summary: {
                        en: 'Keeps each conversation in order, retries transient errors, and quarantines persistent failures.',
                        es: 'Mantiene el orden por conversación, hace retries y aparta en DLQ lo que sigue fallando.',
                    },
                    rationale: {
                        en: 'Decouples webhook bursts from processing so rapid consecutive customer texts never race.',
                        es: 'Desacopla picos de webhooks para que mensajes seguidos del mismo usuario no generen race conditions.',
                    },
                    tone: 'guard',
                },
            ],
        },
        {
            id: 'routing',
            step: '03',
            title: { en: 'Flow vs AI Boundary', es: 'Flows vs AI Boundary' },
            nodes: [
                {
                    id: 'a-flow',
                    label: { en: 'Guided Flow Engine', es: 'Guided Flow Engine' },
                    tech: 'Python · AWS Lambda · Deterministic',
                    summary: {
                        en: 'Drives slot selection, confirmations, and rescheduling deterministically.',
                        es: 'Maneja selección de horarios, confirmaciones y reprogramaciones de forma determinista.',
                    },
                    rationale: {
                        en: 'State transitions and booking confirmations belong in ordinary code—cheaper and predictable.',
                        es: 'Las transiciones de estado y confirmaciones van en código tradicional: más barato y predecible.',
                    },
                },
                {
                    id: 'a-agent',
                    label: { en: 'Read-Only Strands Agent', es: 'Strands Agent (Read-Only)' },
                    tech: 'Strands · Bedrock AgentCore · No DB Creds',
                    summary: {
                        en: 'Handles open customer questions without holding booking or database credentials.',
                        es: 'Responde preguntas abiertas sin credenciales de reservas ni de DB.',
                    },
                    rationale: {
                        en: 'Strict privilege boundary: AI helps with messy text while remaining incapable of mutating state.',
                        es: 'Boundary estricto de permisos: la IA resuelve texto libre sin poder mutar el estado.',
                    },
                    tone: 'ai',
                },
            ],
        },
        {
            id: 'state',
            step: '04',
            title: { en: 'Multi-Tenant State & Reminders', es: 'Multi-Tenant State & Eventos' },
            nodes: [
                {
                    id: 'a-go',
                    label: { en: 'Multi-Tenant Go API', es: 'Multi-Tenant Go API' },
                    tech: 'Go · Lambda · API Gateway',
                    summary: {
                        en: 'Scopes every read and write strictly to one business tenant.',
                        es: 'Acota cada read y write estrictamente a un solo tenant.',
                    },
                    rationale: {
                        en: 'Tenant scoping at the API boundary + Go’s low latency keeps multi-business operations clean.',
                        es: 'Aislar por tenant en la API junto con la baja latencia de Go mantiene limpio el entorno multi-tenant.',
                    },
                },
                {
                    id: 'a-dynamo',
                    label: { en: 'Single-Table DynamoDB', es: 'Single-Table DynamoDB' },
                    tech: 'Date & Phone GSIs · Atomic Transactions',
                    summary: {
                        en: 'Indexes calendars by date and customers by phone; writes bookings in transactions.',
                        es: 'GSIs para agenda por fecha y cliente por teléfono; turnos escritos con transactions.',
                    },
                    rationale: {
                        en: 'Transactional writes prevent two users from claiming the same appointment slot simultaneously.',
                        es: 'Las transactions evitan que dos personas tomen el mismo horario al mismo tiempo.',
                    },
                    tone: 'data',
                },
                {
                    id: 'a-step',
                    label: { en: 'Step Functions + Outbox', es: 'Step Functions + Outbox' },
                    tech: 'Scheduled Reminders · Recovery Outbox',
                    summary: {
                        en: 'Sends confirm/reschedule buttons before appointments and recovers missed notifications.',
                        es: 'Dispara recordatorios con botones de confirmar/reprogramar y recupera notificaciones caídas.',
                    },
                    rationale: {
                        en: 'Time-based workflows and an outbox ensure reminders aren’t silently lost on temporary outages.',
                        es: 'Step Functions y el outbox pattern evitan perder recordatorios si algún servicio falla.',
                    },
                    tone: 'guard',
                },
            ],
        },
    ],
    pipelineLabel: {
        en: 'Quality gates & delivery pipeline',
        es: 'Quality gates & delivery pipeline',
    },
    pipeline: [
        {
            id: 'a-gates',
            label: { en: 'Quality Gates', es: 'Quality Gates' },
            tech: 'GitHub Actions · Automated Checks',
            summary: {
                en: 'Runs tests and static checks on every change before promotion.',
                es: 'Corre tests y checks estáticos en cada cambio antes de promoverlo.',
            },
            rationale: {
                en: 'Small, verified releases isolate regressions early.',
                es: 'Releases chicos y validados detectan regresiones rápido.',
            },
            tone: 'guard',
        },
        {
            id: 'a-staging',
            label: { en: 'Staging + Smoke Tests', es: 'Staging + Smoke Tests' },
            tech: 'Staging Env · Live API Smoke Suite',
            summary: {
                en: 'Verifies end-to-end API endpoints in staging before production rollout.',
                es: 'Verifica los endpoints de la API en staging antes del deploy a producción.',
            },
            rationale: {
                en: 'Catches integration, IAM, and gateway wiring issues that unit tests miss.',
                es: 'Detecta errores de integración, IAM o gateway que los unit tests no cubren.',
            },
        },
        {
            id: 'a-cdk',
            label: { en: 'AWS CDK Stacks', es: 'AWS CDK Stacks' },
            tech: 'TypeScript · Serverless Infra',
            summary: {
                en: 'Provisions Lambda, SQS, Step Functions, DynamoDB, API Gateway, and AgentCore.',
                es: 'Provisiona Lambda, SQS, Step Functions, DynamoDB, API Gateway y AgentCore.',
            },
            rationale: {
                en: 'Identical IaC blueprints keep staging and production in sync.',
                es: 'La misma IaC mantiene staging y producción alineados.',
            },
        },
    ],
};
