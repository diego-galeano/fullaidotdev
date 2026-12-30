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
        es: 'Arquitectura del sistema y flujo',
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
                en: 'One mobile/web codebase talks to Go microservices on Lambda. Tino skips vector retrieval and keeps the full guide in a cached prompt behind a daily per-person cap and a Bedrock guardrail.',
                es: 'Un solo código mobile y web habla con microservices en Go sobre Lambda. Tino evita un retriever y lleva la guía completa en un prompt cacheado detrás de un tope diario por persona y un guardrail de Bedrock.',
            },
        },
        {
            id: 'tino',
            label: { en: 'Ask Tino flow', es: 'Flujo de Tino' },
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
                en: 'The guide fits in context, so the whole document travels in the model’s cached prompt. Every answer names the exact guide sections it came from—or routes to the human team when a case needs a consultation.',
                es: 'La guía entra en contexto, así que viaja entera en el prompt cacheado del modelo. Cada respuesta indica de qué secciones salió o deriva al equipo humano si hace falta una consulta.',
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
                en: 'A daily per-user cap in DynamoDB is checked before calling the model, prompt caching avoids paying for the full guide on each turn, and a 36-question eval must pass before GitHub Actions deploys via keyless OIDC.',
                es: 'Se controla un tope diario por persona en DynamoDB antes de llamar al modelo, el prompt cacheado evita pagar la guía entera en cada mensaje y un eval de 36 preguntas valida cada deploy por OIDC sin claves.',
            },
        },
    ],
    lanes: [
        {
            id: 'clients',
            step: '01',
            title: { en: 'Clients', es: 'Clientes' },
            nodes: [
                {
                    id: 's-expo',
                    label: { en: 'Mobile & Web App', es: 'App Mobile y Web' },
                    tech: 'React Native · Expo Router · TS',
                    summary: {
                        en: 'Single codebase for iOS, Android, and installable web in Spanish and Italian.',
                        es: 'Un solo código para iOS, Android y web instalable, en español e italiano.',
                    },
                    rationale: {
                        en: 'Avoids maintaining three separate frontends for a community project while supporting phone installation.',
                        es: 'Evita mantener tres frontends separados en un proyecto comunitario y permite instalarla en el teléfono.',
                    },
                },
                {
                    id: 's-admin',
                    label: { en: 'Admin Panel', es: 'Panel Admin' },
                    tech: 'Next.js App Router · AWS Amplify',
                    summary: {
                        en: 'Internal interface for managing guide content and consultation requests.',
                        es: 'Interfaz interna para gestionar la guía y las solicitudes de consulta.',
                    },
                    rationale: {
                        en: 'Decoupled from the public mobile/web app so team workflows iterate independently.',
                        es: 'Separado de la app pública para iterar los flujos internos de forma independiente.',
                    },
                },
            ],
        },
        {
            id: 'edge',
            step: '02',
            title: { en: 'Edge & API', es: 'Edge y API' },
            nodes: [
                {
                    id: 's-apigw',
                    label: { en: 'Gateway & Auth', es: 'Gateway y Auth' },
                    tech: 'API Gateway · Cognito',
                    summary: {
                        en: 'Single entry point authenticating users and routing requests to Go services.',
                        es: 'Punto único de entrada que autentica usuarios y enruta a los servicios en Go.',
                    },
                    rationale: {
                        en: 'Centralizes JWT verification and rate/identity context before any compute runs.',
                        es: 'Centraliza la verificación de identidad antes de ejecutar compute.',
                    },
                },
                {
                    id: 's-go',
                    label: { en: 'Go Microservices', es: 'Microservices en Go' },
                    tech: 'Go · AWS Lambda',
                    summary: {
                        en: 'Serverless backend handling guide endpoints, user state, and consultation requests.',
                        es: 'Backend serverless para endpoints de la guía, estado de usuarios y pedidos de consulta.',
                    },
                    rationale: {
                        en: 'Lambda scales to zero when idle; compiled Go binaries keep cold starts fast for interactive requests.',
                        es: 'Lambda baja a cero sin tráfico y los binarios en Go mantienen cold starts rápidos.',
                    },
                },
                {
                    id: 's-dynamo',
                    label: { en: 'Application State', es: 'Estado de la App' },
                    tech: 'Amazon DynamoDB',
                    summary: {
                        en: 'Stores user profiles, daily message counters, and consultation handoffs.',
                        es: 'Guarda perfiles, contadores diarios de uso y derivaciones a consulta.',
                    },
                    rationale: {
                        en: 'Predictable single-digit millisecond reads for quota checks with pay-per-request pricing.',
                        es: 'Lecturas rápidas para chequear topes diarios con costo por uso real.',
                    },
                    tone: 'data',
                },
            ],
        },
        {
            id: 'ai',
            step: '03',
            title: { en: 'Tino Safeguards & Agent', es: 'Guardrails y Agente Tino' },
            nodes: [
                {
                    id: 's-cap',
                    label: { en: 'Daily Cap Check', es: 'Tope Diario' },
                    tech: 'Pre-model Lambda Guard',
                    summary: {
                        en: 'Checks the per-person daily quota before any Bedrock model call is made.',
                        es: 'Controla el tope diario por persona antes de llamar al modelo.',
                    },
                    rationale: {
                        en: 'Hard cost boundary for a free public app—abuse stops before token spend occurs.',
                        es: 'Límite duro de costo para una app gratuita: corta el exceso antes de gastar tokens.',
                    },
                    tone: 'guard',
                },
                {
                    id: 's-guardrail',
                    label: { en: 'Bedrock Guardrail', es: 'Guardrail de Bedrock' },
                    tech: 'Amazon Bedrock Guardrails',
                    summary: {
                        en: 'Enforces topic boundaries and safety policies on inputs and model outputs.',
                        es: 'Aplica límites de tema y políticas de seguridad en entradas y respuestas.',
                    },
                    rationale: {
                        en: 'Keeps Tino scoped to Sardinian relocation topics instead of acting as a general chatbot.',
                        es: 'Mantiene a Tino acotado a la mudanza a Sardegna en lugar de responder cualquier tema.',
                    },
                    tone: 'guard',
                },
                {
                    id: 's-strands',
                    label: { en: 'Tino Agent', es: 'Agente Tino' },
                    tech: 'Python · Strands · Bedrock AgentCore',
                    summary: {
                        en: 'Runs the grounded conversation loop and formats section citations.',
                        es: 'Ejecuta el flujo conversacional con fuentes y formatea las citas por sección.',
                    },
                    rationale: {
                        en: 'Python + Strands fits agent orchestration cleanly while Go handles fast CRUD endpoints.',
                        es: 'Python con Strands resuelve la orquestación del agente mientras Go atiende los endpoints CRUD.',
                    },
                    tone: 'ai',
                },
            ],
        },
        {
            id: 'grounding',
            step: '04',
            title: { en: 'Grounding & Handoff', es: 'Fuentes y Derivación' },
            nodes: [
                {
                    id: 's-llm',
                    label: { en: 'Bedrock LLM + Prompt Cache', es: 'LLM en Bedrock + Prompt Cache' },
                    tech: 'Cached Full Guide · Source Citations',
                    summary: {
                        en: 'Holds the complete guide in the cached prompt and ends every reply with exact sections.',
                        es: 'Lleva la guía completa en el prompt cacheado y termina cada respuesta citando las secciones.',
                    },
                    rationale: {
                        en: 'Skipping a vector retriever avoids missing context across chunks and cuts repeated input-token cost.',
                        es: 'Evitar un retriever elimina cortes de contexto entre chunks y reduce el costo repetido de tokens.',
                    },
                    tone: 'ai',
                },
                {
                    id: 's-human',
                    label: { en: 'Human Consultation', es: 'Consulta con el Equipo' },
                    tech: 'Structured Escalation',
                    summary: {
                        en: 'Passes complex personal citizenship or visa cases straight to the team.',
                        es: 'Pasa los casos particulares de ciudadanía o visas directamente al equipo.',
                    },
                    rationale: {
                        en: 'AI guides standard rules; people handle edge cases that carry legal consequences.',
                        es: 'La IA orienta sobre reglas generales; las personas atienden casos particulares.',
                    },
                },
            ],
        },
    ],
    pipelineLabel: {
        en: 'Verification & deployment pipeline',
        es: 'Pipeline de verificación y deploy',
    },
    pipeline: [
        {
            id: 's-eval',
            label: { en: '36-Question Eval', es: 'Eval de 36 Preguntas' },
            tech: 'Pre-release Regression Gate',
            summary: {
                en: 'Automated 36-case suite (ES & IT) checking grounding, verdict refusals, prompt injections, hand-offs, and pet-travel rules before release.',
                es: 'Suite automática de 36 casos (ES e IT) que valida fuentes, rechazo de veredictos, prompt injections, derivaciones y viajes con mascotas antes del release.',
            },
            rationale: {
                en: 'Prevents prompt or model updates from silently breaking grounding or citations.',
                es: 'Evita que cambios de prompt o modelo rompan el grounding o las citas.',
            },
            tone: 'guard',
        },
        {
            id: 's-oidc',
            label: { en: 'Keyless CI/CD', es: 'CI/CD sin Claves' },
            tech: 'GitHub Actions · AWS OIDC',
            summary: {
                en: 'Deploys using short-lived federated tokens with zero stored AWS keys.',
                es: 'Despliega con tokens temporales federados, sin credenciales estáticas de AWS.',
            },
            rationale: {
                en: 'Eliminates long-lived IAM secrets in CI.',
                es: 'Elimina secretos permanentes de IAM en el repositorio.',
            },
        },
        {
            id: 's-cdk',
            label: { en: 'Infrastructure as Code', es: 'Infraestructura como Código' },
            tech: 'AWS CDK (TypeScript)',
            summary: {
                en: 'Defines Lambda, API Gateway, DynamoDB, Cognito, and AgentCore stacks reproducibly.',
                es: 'Define en código los stacks de Lambda, API Gateway, DynamoDB, Cognito y AgentCore.',
            },
            rationale: {
                en: 'Versioned infrastructure keeps environments consistent and auditable.',
                es: 'La infraestructura versionada mantiene entornos reproducibles y auditables.',
            },
        },
    ],
};

export const agendasoDiagram: DiagramSpec = {
    id: 'agendaso',
    title: {
        en: 'Event-driven booking & AI isolation',
        es: 'Turnos por eventos e aislamiento de IA',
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
                es: 'Núcleo determinista, IA aislada',
            },
            description: {
                en: 'WhatsApp traffic enters ordered SQS queues. Guided Python flows and Go transactions own booking correctness; the Strands agent answers open questions in read-only mode without database or booking credentials.',
                es: 'Los mensajes de WhatsApp entran por queues SQS en orden. Los flujos guiados en Python y las transacciones en Go aseguran los turnos; el agente Strands responde dudas abiertas en solo lectura, sin credenciales de base ni de reservas.',
            },
        },
        {
            id: 'booking',
            label: { en: 'Safe booking flow', es: 'Reserva segura' },
            activeNodes: ['a-wa', 'a-sqs', 'a-flow', 'a-go', 'a-dynamo', 'a-pwa'],
            title: {
                en: 'Zero double-booking under concurrent chats',
                es: 'Sin doble reserva ante mensajes simultáneos',
            },
            description: {
                en: 'SQS serializes each conversation in order. Guided flows validate free slots and call the multi-tenant Go API, which writes bookings inside DynamoDB transactions so two customers cannot claim the same slot.',
                es: 'SQS ordena cada conversación. El flujo guiado valida horarios libres y llama a la API multi-tenant en Go, que escribe cada turno en una transacción de DynamoDB para impedir dobles reservas.',
            },
        },
        {
            id: 'isolation',
            label: { en: 'Read-only AI isolation', es: 'IA aislada (solo lectura)' },
            activeNodes: ['a-wa', 'a-sqs', 'a-flow', 'a-agent'],
            title: {
                en: 'Why the LLM holds zero write credentials',
                es: 'Por qué el modelo no tiene acceso de escritura',
            },
            description: {
                en: 'Only open-ended questions route to the Strands agent on Bedrock AgentCore. Because it holds no booking or database credentials, an LLM mistake can never alter a schedule or leak another business’s data.',
                es: 'Solo las preguntas abiertas pasan al agente Strands en Bedrock AgentCore. Al no tener credenciales de turnos ni de base de datos, un error del modelo nunca puede modificar una agenda ni mezclar negocios.',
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
                es: 'Step Functions programa recordatorios automáticos con botones para confirmar o reprogramar, un outbox recupera notificaciones pendientes y una dead-letter queue aparta mensajes que siguen fallando.',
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
                        es: 'Eliminar descargas quita fricción para barberías, consultorios, veterinarias y estudios.',
                    },
                },
                {
                    id: 'a-pwa',
                    label: { en: 'Owner Dashboard PWA', es: 'Panel del Negocio (PWA)' },
                    tech: 'Next.js 16 · React 19 · Amplify · Cognito',
                    summary: {
                        en: 'Installable calendar control panel where businesses manage slots and services.',
                        es: 'Panel instalable donde cada negocio gestiona su agenda y sus servicios.',
                    },
                    rationale: {
                        en: 'Single calendar view gives owners manual control alongside automated WhatsApp bookings.',
                        es: 'Un panel único le da al dueño control manual junto a los turnos por WhatsApp.',
                    },
                },
            ],
        },
        {
            id: 'ingress',
            step: '02',
            title: { en: 'Ordered Ingress', es: 'Ingreso Ordenado' },
            nodes: [
                {
                    id: 'a-sqs',
                    label: { en: 'SQS Queues + DLQ', es: 'Queues SQS + DLQ' },
                    tech: 'Ordering · Retries · Dead-Letter Queue',
                    summary: {
                        en: 'Keeps each conversation in order, retries transient errors, and quarantines persistent failures.',
                        es: 'Mantiene el orden de cada conversación, reintenta fallos y aparta en DLQ lo que sigue fallando.',
                    },
                    rationale: {
                        en: 'Decouples webhook bursts from processing so rapid consecutive customer texts never race.',
                        es: 'Desacopla los picos de webhooks para que mensajes seguidos del cliente no compitan entre sí.',
                    },
                    tone: 'guard',
                },
            ],
        },
        {
            id: 'routing',
            step: '03',
            title: { en: 'Flow vs AI Boundary', es: 'Flujo Guiado vs IA' },
            nodes: [
                {
                    id: 'a-flow',
                    label: { en: 'Guided Flow Engine', es: 'Flujos de Conversación' },
                    tech: 'Python · AWS Lambda · Deterministic',
                    summary: {
                        en: 'Drives slot selection, confirmations, and rescheduling deterministically.',
                        es: 'Maneja selección de horarios, confirmaciones y reprogramaciones de forma determinista.',
                    },
                    rationale: {
                        en: 'State transitions and booking confirmations belong in ordinary code—cheaper and predictable.',
                        es: 'Las transiciones de estado y confirmaciones van en código común: más barato y predecible.',
                    },
                },
                {
                    id: 'a-agent',
                    label: { en: 'Read-Only Strands Agent', es: 'Agente Strands Solo Lectura' },
                    tech: 'Strands · Bedrock AgentCore · No DB Creds',
                    summary: {
                        en: 'Handles open customer questions without holding booking or database credentials.',
                        es: 'Responde preguntas abiertas sin credenciales de turnos ni de base de datos.',
                    },
                    rationale: {
                        en: 'Strict privilege boundary: AI helps with messy text while remaining incapable of mutating state.',
                        es: 'Límite estricto de privilegios: la IA ayuda con texto libre sin poder alterar el estado.',
                    },
                    tone: 'ai',
                },
            ],
        },
        {
            id: 'state',
            step: '04',
            title: { en: 'Multi-Tenant State & Reminders', es: 'Estado Multi-Tenant y Eventos' },
            nodes: [
                {
                    id: 'a-go',
                    label: { en: 'Multi-Tenant Go API', es: 'API Multi-Tenant en Go' },
                    tech: 'Go · Lambda · API Gateway',
                    summary: {
                        en: 'Scopes every read and write strictly to one business tenant.',
                        es: 'Acota cada consulta y escritura estrictamente a un solo negocio.',
                    },
                    rationale: {
                        en: 'Tenant scoping at the API boundary + Go’s low latency keeps multi-business operations clean.',
                        es: 'Acotar por tenant en la API junto con la baja latencia de Go mantiene el aislamiento limpio.',
                    },
                },
                {
                    id: 'a-dynamo',
                    label: { en: 'Single-Table DynamoDB', es: 'DynamoDB Single-Table' },
                    tech: 'Date & Phone GSIs · Atomic Transactions',
                    summary: {
                        en: 'Indexes calendars by date and customers by phone; writes bookings in transactions.',
                        es: 'Índices para agenda por fecha y cliente por teléfono; turnos escritos en transacciones.',
                    },
                    rationale: {
                        en: 'Transactional writes prevent two users from claiming the same appointment slot simultaneously.',
                        es: 'Las transacciones evitan que dos personas tomen el mismo horario al mismo tiempo.',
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
                        es: 'Los flujos temporizados y el outbox evitan que se pierdan recordatorios ante caídas.',
                    },
                    tone: 'guard',
                },
            ],
        },
    ],
    pipelineLabel: {
        en: 'Quality gates & delivery pipeline',
        es: 'Quality gates y pipeline de entrega',
    },
    pipeline: [
        {
            id: 'a-gates',
            label: { en: 'Quality Gates', es: 'Quality Gates' },
            tech: 'GitHub Actions · Automated Checks',
            summary: {
                en: 'Runs tests and static checks on every change before promotion.',
                es: 'Ejecuta tests y validaciones automáticas en cada cambio antes de promoverlo.',
            },
            rationale: {
                en: 'Small, verified releases isolate regressions early.',
                es: 'Releases chicos y verificados aíslan regresiones rápido.',
            },
            tone: 'guard',
        },
        {
            id: 'a-staging',
            label: { en: 'Staging + Smoke Tests', es: 'Staging + Smoke Tests' },
            tech: 'Staging Env · Live API Smoke Suite',
            summary: {
                en: 'Verifies end-to-end API endpoints in staging before production rollout.',
                es: 'Verifica los endpoints de la API en staging antes de pasar a producción.',
            },
            rationale: {
                en: 'Catches integration, IAM, and gateway wiring issues that unit tests miss.',
                es: 'Detecta errores de integración, permisos o gateway que los unit tests no ven.',
            },
        },
        {
            id: 'a-cdk',
            label: { en: 'AWS CDK Stacks', es: 'Stacks en AWS CDK' },
            tech: 'TypeScript · Serverless Infra',
            summary: {
                en: 'Provisions Lambda, SQS, Step Functions, DynamoDB, API Gateway, and AgentCore.',
                es: 'Provisiona Lambda, SQS, Step Functions, DynamoDB, API Gateway y AgentCore.',
            },
            rationale: {
                en: 'Identical IaC blueprints keep staging and production in sync.',
                es: 'El mismo código de infraestructura mantiene staging y producción alineados.',
            },
        },
    ],
};
