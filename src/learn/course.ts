// Made by scripts/learning.mjs. Titles and one-line summaries: the lessons themselves stay private.
export interface Item { id: string; title: string; text?: string; boss?: boolean }
export interface Chapter { name: string; text: string; demo: string; builds: Item[] }
export interface Block { id: string; track: string; code: string; name: string; text: string; quests: Item[] }
/** parts: [weight in the exam, the quests that cover it] */
export interface Exam { id: string; by: string; code: string; name: string; parts: [number, string[]][] }

export const CHAPTERS: Chapter[] = [
 {
  "name": "C++ from zero",
  "text": "Set up your Mac, then meet every major idea in the language through tiny programs. Guess what each one prints before you look.",
  "demo": "life",
  "builds": [
   {
    "id": "c0s",
    "title": "Set up your Mac",
    "text": "One command that compiles and runs any C++ file you write."
   },
   {
    "id": "c0a",
    "title": "Variables and types",
    "text": "A small unit converter that takes what you type."
   },
   {
    "id": "c0b",
    "title": "Decisions and loops",
    "text": "A number-guessing game in the terminal."
   },
   {
    "id": "c0c",
    "title": "Functions and references",
    "text": "A small maths toolkit split over three files."
   },
   {
    "id": "c0d",
    "title": "Vectors, strings and maps",
    "text": "A word counter with bars drawn in text."
   },
   {
    "id": "c0e",
    "title": "Pointers and memory",
    "text": "Your own drawing of what is in memory, and proof that it’s right."
   },
   {
    "id": "c0f",
    "title": "Structs and classes",
    "text": "A fraction type that adds and prints like a built-in number."
   },
   {
    "id": "c0g",
    "title": "Templates, lambdas and errors",
    "text": "One timing tool that works on any function you give it."
   },
   {
    "id": "c0h",
    "title": "Life in the terminal",
    "text": "A living, shifting pattern, from three rules and code that is all yours.",
    "boss": true
   }
  ]
 },
 {
  "name": "C++ with pictures",
  "text": "Put the basics to work. Every build here makes a picture, and you learn the harder parts of the language by needing them.",
  "demo": "donut",
  "builds": [
   {
    "id": "c1a",
    "title": "Your first picture, byte by byte",
    "text": "A colour gradient you wrote to disk yourself."
   },
   {
    "id": "c1b",
    "title": "A Vec3 you will use all year",
    "text": "A row of green ticks from a test program you wrote."
   },
   {
    "id": "c1c",
    "title": "Break memory, then own it",
    "text": "AddressSanitizer pointing at the exact line where you corrupted memory."
   },
   {
    "id": "c1d",
    "title": "The spinning donut",
    "text": "A shaded torus turning in your terminal."
   },
   {
    "id": "c1e",
    "title": "Mandelbrot zoom film",
    "text": "A smooth dive into the Mandelbrot set, as a video you can send people.",
    "boss": true
   }
  ]
 },
 {
  "name": "A window that moves",
  "text": "SDL gives you a window, a pixel buffer and the mouse. Everything drawn in it is yours.",
  "demo": "sand",
  "builds": [
   {
    "id": "c2a",
    "title": "Open a window and own the pixels",
    "text": "A live plasma pattern filling a window at 60 frames a second."
   },
   {
    "id": "c2b",
    "title": "Lines, circles and a tiny paint program",
    "text": "Something you drew with your mouse, on your own drawing code."
   },
   {
    "id": "c2c",
    "title": "Falling sand",
    "text": "Sand piling up, water finding its level, fire eating wood."
   },
   {
    "id": "c2d",
    "title": "Ten thousand colliding balls",
    "text": "A crowd of balls pouring into a bowl, jostling and settling.",
    "boss": true
   }
  ]
 },
 {
  "name": "3D without a GPU",
  "text": "Write the graphics pipeline yourself, in plain C++, and you will understand what a GPU does.",
  "demo": "raster",
  "builds": [
   {
    "id": "c3a",
    "title": "One perfect triangle",
    "text": "A triangle blending smoothly from red to green to blue."
   },
   {
    "id": "c3b",
    "title": "From a cube in space to the screen",
    "text": "A wireframe cube you can orbit with the mouse."
   },
   {
    "id": "c3c",
    "title": "Load a model and shade it",
    "text": "The Stanford bunny, solid and lit, drawn by you."
   },
   {
    "id": "c3d",
    "title": "A little world you can walk through",
    "text": "A lit scene with shadows, and you walking around in it.",
    "boss": true
   }
  ]
 },
 {
  "name": "Light, honestly",
  "text": "Stop faking it. Follow rays of light and let soft shadows, reflections and glow appear by themselves.",
  "demo": "trace",
  "builds": [
   {
    "id": "c4a",
    "title": "Rays against spheres",
    "text": "Shaded spheres with crisp shadows and mirror reflections."
   },
   {
    "id": "c4b",
    "title": "Path tracing",
    "text": "Soft light bleeding colour from one surface to the next."
   },
   {
    "id": "c4c",
    "title": "Go a hundred times faster with a tree",
    "text": "A full bunny in glass, in seconds rather than hours."
   },
   {
    "id": "c4d",
    "title": "One photograph",
    "text": "A single image good enough to print and hang up.",
    "boss": true
   }
  ]
 },
 {
  "name": "Worlds that obey rules",
  "text": "Physics on screen: cloth, smoke and a colliding pair of galaxies.",
  "demo": "orbit",
  "builds": [
   {
    "id": "c5a",
    "title": "Why your planet flies away",
    "text": "Two planets, one law of gravity. One drifts off, one orbits for ever."
   },
   {
    "id": "c5b",
    "title": "Cloth you can tear",
    "text": "A curtain blowing in the wind that rips when you pull too hard."
   },
   {
    "id": "c5c",
    "title": "Smoke and ink",
    "text": "Ink swirling behind your cursor."
   },
   {
    "id": "c5d",
    "title": "Two galaxies collide",
    "text": "50,000 stars, two spirals, one slow collision, with tidal tails flung out into space.",
    "boss": true
   }
  ]
 },
 {
  "name": "The black hole",
  "text": "The one from the videos. Real equations, your own renderer.",
  "demo": "photon",
  "builds": [
   {
    "id": "c6a",
    "title": "Bend a single ray of light",
    "text": "A fan of light rays curving around a black hole, some of them swallowed."
   },
   {
    "id": "c6b",
    "title": "The shadow and the bent sky",
    "text": "A black disc with the whole starfield warped around it."
   },
   {
    "id": "c6c",
    "title": "The glowing disk",
    "text": "The famous shape: a ring arching over and under the shadow."
   },
   {
    "id": "c6d",
    "title": "The flyby",
    "text": "Twenty seconds of film: falling past a black hole that you made.",
    "boss": true
   }
  ]
 },
 {
  "name": "Unleash the M5",
  "text": "Metal is the GPU language your Mac speaks. The same ideas as CUDA, on hardware you own.",
  "demo": "swirl",
  "builds": [
   {
    "id": "c7a",
    "title": "Hello, GPU",
    "text": "A thousand squares, computed all at once."
   },
   {
    "id": "c7b",
    "title": "Mandelbrot, live",
    "text": "The film from chapter 1, now under your mouse in real time."
   },
   {
    "id": "c7c",
    "title": "A million particles",
    "text": "A million points streaming through a flow field."
   },
   {
    "id": "c7d",
    "title": "The black hole, in real time",
    "text": "You, flying around your own black hole with the mouse.",
    "boss": true
   }
  ]
 },
 {
  "name": "CUDA, on borrowed metal",
  "text": "CUDA needs an NVIDIA GPU, and no current Mac has one. So you borrow one in a browser tab.",
  "demo": "blocks",
  "builds": [
   {
    "id": "c8a",
    "title": "Rent a GPU and say hello",
    "text": "Your kernel running on an NVIDIA card in a data centre."
   },
   {
    "id": "c8b",
    "title": "Three Mandelbrots",
    "text": "One image, three machines, one honest chart."
   },
   {
    "id": "c8c",
    "title": "Gravity, every pair",
    "text": "Your galaxies again, with no approximation at all."
   },
   {
    "id": "c8d",
    "title": "Your path tracer in CUDA",
    "text": "The scene from chapter 4, rendered on an NVIDIA card.",
    "boss": true
   }
  ]
 },
 {
  "name": "Your own week",
  "text": "No spec this time. One idea, seven days, one video.",
  "demo": "boids",
  "builds": [
   {
    "id": "c9a",
    "title": "Seven days, from scratch",
    "text": "Something nobody has given you instructions for.",
    "boss": true
   }
  ]
 }
]
export const ORDER: string[] = ["w1","w2","w3","w5","ai1","w4","w6","w7","w8","w9","w10","w11","ai2","ai3","ai4","ai5","w12","aws","gcp","az","dbx"]
export const BLOCKS: Block[] = [
 {
  "id": "w1",
  "track": "core",
  "code": "1",
  "name": "Toolbelt",
  "text": "Git, HTTP APIs, Docker and Compose: the tools every other week stands on.",
  "quests": [
   {
    "id": "w1q1",
    "title": "Git beyond add and commit"
   },
   {
    "id": "w1q2",
    "title": "How services talk: HTTP and APIs"
   },
   {
    "id": "w1q3",
    "title": "Docker, properly"
   },
   {
    "id": "w1q4",
    "title": "Docker Compose: many services, one command"
   },
   {
    "id": "w1b",
    "title": "Notebook to service",
    "boss": true
   }
  ]
 },
 {
  "id": "w2",
  "track": "core",
  "code": "2",
  "name": "Relational DBs",
  "text": "Postgres from the inside: transactions, indexes, modeling, and how one database scales.",
  "quests": [
   {
    "id": "w2q1",
    "title": "Why Postgres is the default"
   },
   {
    "id": "w2q2",
    "title": "Indexes and query plans"
   },
   {
    "id": "w2q3",
    "title": "Data modeling and migrations"
   },
   {
    "id": "w2q4",
    "title": "When one database isn't enough"
   },
   {
    "id": "w2b",
    "title": "Storage for a labeling platform",
    "boss": true
   }
  ]
 },
 {
  "id": "w3",
  "track": "core",
  "code": "3",
  "name": "Data zoo",
  "text": "Key-value, documents, wide-column, object storage, vectors: what each is for.",
  "quests": [
   {
    "id": "w3q1",
    "title": "Redis: the Swiss army knife in memory"
   },
   {
    "id": "w3q2",
    "title": "Documents and wide-column stores"
   },
   {
    "id": "w3q3",
    "title": "Object storage, Parquet and the lakehouse"
   },
   {
    "id": "w3q4",
    "title": "Vector and search databases"
   },
   {
    "id": "w3b",
    "title": "Pick the right store",
    "boss": true
   }
  ]
 },
 {
  "id": "w5",
  "track": "core",
  "code": "4",
  "name": "Scale",
  "text": "Estimation, load balancing, replication and reliability: the theory interviews and reviews test.",
  "quests": [
   {
    "id": "w5q1",
    "title": "Back-of-the-envelope estimation"
   },
   {
    "id": "w5q2",
    "title": "Scaling out: stateless services and load balancers"
   },
   {
    "id": "w5q3",
    "title": "Replication, sharding and consistency"
   },
   {
    "id": "w5q4",
    "title": "Reliability patterns"
   },
   {
    "id": "w5b",
    "title": "An assistant for a million users",
    "boss": true
   }
  ]
 },
 {
  "id": "w4",
  "track": "core",
  "code": "5",
  "name": "Async",
  "text": "Caches, background jobs, queues and event streams: getting slow work off the request path.",
  "quests": [
   {
    "id": "w4q1",
    "title": "Caching patterns"
   },
   {
    "id": "w4q2",
    "title": "Background jobs and task queues"
   },
   {
    "id": "w4q3",
    "title": "Brokers vs event streams: RabbitMQ and Kafka"
   },
   {
    "id": "w4q4",
    "title": "Event-driven architecture"
   },
   {
    "id": "w4b",
    "title": "Ingest 100k PDFs a day",
    "boss": true
   }
  ]
 },
 {
  "id": "w6",
  "track": "core",
  "code": "6",
  "name": "Cloud",
  "text": "Regions, networking, IAM and infrastructure as code, practised locally for free.",
  "quests": [
   {
    "id": "w6q1",
    "title": "The cloud mental model"
   },
   {
    "id": "w6q2",
    "title": "Cloud networking"
   },
   {
    "id": "w6q3",
    "title": "IAM and secrets"
   },
   {
    "id": "w6q4",
    "title": "Infrastructure as code with Terraform"
   },
   {
    "id": "w6b",
    "title": "Put the assistant on a cloud",
    "boss": true
   }
  ]
 },
 {
  "id": "w7",
  "track": "core",
  "code": "7",
  "name": "Kubernetes",
  "text": "Running containers across machines: deployments, probes, autoscaling, safe rollouts, GPUs.",
  "quests": [
   {
    "id": "w7q1",
    "title": "Why orchestration: Kubernetes basics"
   },
   {
    "id": "w7q2",
    "title": "Health, resources and autoscaling"
   },
   {
    "id": "w7q3",
    "title": "Packaging and safe deploys"
   },
   {
    "id": "w7q4",
    "title": "GPUs and ML platforms on Kubernetes"
   },
   {
    "id": "w7b",
    "title": "A platform for three models",
    "boss": true
   }
  ]
 },
 {
  "id": "w8",
  "track": "core",
  "code": "8",
  "name": "CI/CD",
  "text": "Team Git, tests for ML code, GitHub Actions and continuous delivery.",
  "quests": [
   {
    "id": "w8q1",
    "title": "Team Git workflows"
   },
   {
    "id": "w8q2",
    "title": "Testing ML code"
   },
   {
    "id": "w8q3",
    "title": "CI with GitHub Actions"
   },
   {
    "id": "w8q4",
    "title": "Continuous delivery and releases"
   },
   {
    "id": "w8b",
    "title": "CI/CD for a model, not just code",
    "boss": true
   }
  ]
 },
 {
  "id": "w9",
  "track": "core",
  "code": "9",
  "name": "Observability",
  "text": "Logs, metrics, traces and SLOs, including quality signals for AI.",
  "quests": [
   {
    "id": "w9q1",
    "title": "Logs, metrics and traces"
   },
   {
    "id": "w9q2",
    "title": "Metrics with Prometheus and Grafana"
   },
   {
    "id": "w9q3",
    "title": "Tracing with OpenTelemetry"
   },
   {
    "id": "w9q4",
    "title": "SLOs, alerts and incidents"
   },
   {
    "id": "w9b",
    "title": "The silent regression",
    "boss": true
   }
  ]
 },
 {
  "id": "w10",
  "track": "core",
  "code": "10",
  "name": "MLOps",
  "text": "Batch vs online, tracking and registries, serving and inference, drift.",
  "quests": [
   {
    "id": "w10q1",
    "title": "Anatomy of an ML system"
   },
   {
    "id": "w10q2",
    "title": "Experiment tracking and the model registry"
   },
   {
    "id": "w10q3",
    "title": "Model serving and LLM inference"
   },
   {
    "id": "w10q4",
    "title": "Monitoring models in production"
   },
   {
    "id": "w10b",
    "title": "Real-time fraud detection",
    "boss": true
   }
  ]
 },
 {
  "id": "w11",
  "track": "core",
  "code": "11",
  "name": "LLM systems",
  "text": "RAG at scale, gateways, evals and guardrails, agents and MCP.",
  "quests": [
   {
    "id": "w11q1",
    "title": "RAG at scale"
   },
   {
    "id": "w11q2",
    "title": "The LLM gateway: routing, fallbacks and cost"
   },
   {
    "id": "w11q3",
    "title": "Evals and guardrails"
   },
   {
    "id": "w11q4",
    "title": "Agents, tools and MCP"
   },
   {
    "id": "w11b",
    "title": "Ask-our-docs for 5,000 employees",
    "boss": true
   }
  ]
 },
 {
  "id": "w12",
  "track": "core",
  "code": "12",
  "name": "Security & robots",
  "text": "Security basics, ROS 2, edge AI and fleets, and writing decisions down.",
  "quests": [
   {
    "id": "w12q1",
    "title": "Security essentials for architects"
   },
   {
    "id": "w12q2",
    "title": "The robotics software stack: ROS 2"
   },
   {
    "id": "w12q3",
    "title": "Edge AI and fleet data"
   },
   {
    "id": "w12q4",
    "title": "Design docs and ADRs"
   },
   {
    "id": "w12b",
    "title": "A robot fleet platform",
    "boss": true
   }
  ]
 },
 {
  "id": "ai1",
  "track": "ai",
  "code": "A1",
  "name": "AI foundations",
  "text": "The AI application stack, how models behave, and prompts as code (AI Engineering ch. 1, 2, 5).",
  "quests": [
   {
    "id": "ai1q1",
    "title": "The AI application stack"
   },
   {
    "id": "ai1q2",
    "title": "Foundation models for engineers"
   },
   {
    "id": "ai1q3",
    "title": "Prompts as code, and prompt attacks"
   },
   {
    "id": "ai1b",
    "title": "Scope an AI feature",
    "boss": true
   }
  ]
 },
 {
  "id": "ai2",
  "track": "ai",
  "code": "A2",
  "name": "Evaluation",
  "text": "Evaluation-driven development: methods, pipelines, model selection and feedback (AI Engineering ch. 3, 4, 10).",
  "quests": [
   {
    "id": "ai2q1",
    "title": "Evaluation methods"
   },
   {
    "id": "ai2q2",
    "title": "Eval pipelines and model selection"
   },
   {
    "id": "ai2q3",
    "title": "Feedback loops and online evaluation"
   },
   {
    "id": "ai2b",
    "title": "An eval plan for a support bot",
    "boss": true
   }
  ]
 },
 {
  "id": "ai3",
  "track": "ai",
  "code": "A3",
  "name": "Agents",
  "text": "Agentic design patterns, agent frameworks, memory and protocols (AI Engineering ch. 6).",
  "quests": [
   {
    "id": "ai3q1",
    "title": "Designing agentic systems"
   },
   {
    "id": "ai3q2",
    "title": "Agent frameworks: LangGraph and friends"
   },
   {
    "id": "ai3q3",
    "title": "Memory, context engineering and protocols"
   },
   {
    "id": "ai3b",
    "title": "A research agent",
    "boss": true
   }
  ]
 },
 {
  "id": "ai4",
  "track": "ai",
  "code": "A4",
  "name": "App stack",
  "text": "Backends, chat frontends and the full production architecture (AI Engineering ch. 10).",
  "quests": [
   {
    "id": "ai4q1",
    "title": "Backends for AI apps"
   },
   {
    "id": "ai4q2",
    "title": "Chat frontends: from Streamlit to Next.js"
   },
   {
    "id": "ai4q3",
    "title": "Production AI architecture"
   },
   {
    "id": "ai4b",
    "title": "A full-stack AI product",
    "boss": true
   }
  ]
 },
 {
  "id": "ai5",
  "track": "ai",
  "code": "A5",
  "name": "Adapting models",
  "text": "Finetuning, dataset engineering and inference optimization (AI Engineering ch. 7, 8, 9).",
  "quests": [
   {
    "id": "ai5q1",
    "title": "Finetuning: when and how"
   },
   {
    "id": "ai5q2",
    "title": "Dataset engineering"
   },
   {
    "id": "ai5q3",
    "title": "Inference optimization"
   },
   {
    "id": "ai5b",
    "title": "Cut the cost 5x",
    "boss": true
   }
  ]
 },
 {
  "id": "aws",
  "track": "cloud",
  "code": "AWS",
  "name": "AWS",
  "text": "The biggest cloud: account basics, serverless, and Bedrock and SageMaker for AI.",
  "quests": [
   {
    "id": "awsq1",
    "title": "AWS core: account, budget, IAM and S3"
   },
   {
    "id": "awsq2",
    "title": "Serverless on AWS: Lambda"
   },
   {
    "id": "awsq3",
    "title": "AI on AWS: Bedrock and SageMaker"
   },
   {
    "id": "awsb",
    "title": "Serverless document Q&A on AWS",
    "boss": true
   }
  ]
 },
 {
  "id": "gcp",
  "track": "cloud",
  "code": "GCP",
  "name": "Google Cloud",
  "text": "Projects and IAM, Cloud Run, BigQuery and Vertex AI.",
  "quests": [
   {
    "id": "gcpq1",
    "title": "Google Cloud core: projects, IAM and Cloud Storage"
   },
   {
    "id": "gcpq2",
    "title": "Cloud Run: serverless containers"
   },
   {
    "id": "gcpq3",
    "title": "BigQuery and Vertex AI"
   },
   {
    "id": "gcpb",
    "title": "Clickstream to churn on Google Cloud",
    "boss": true
   }
  ]
 },
 {
  "id": "az",
  "track": "cloud",
  "code": "Az",
  "name": "Azure",
  "text": "Resource groups and Entra ID, Container Apps, Foundry, AI Search and Azure ML.",
  "quests": [
   {
    "id": "azq1",
    "title": "Azure core: subscriptions, resource groups and Entra ID"
   },
   {
    "id": "azq2",
    "title": "Azure Container Apps and Functions"
   },
   {
    "id": "azq3",
    "title": "AI on Azure: Foundry, AI Search and Azure ML"
   },
   {
    "id": "azb",
    "title": "Enterprise copilot on Azure",
    "boss": true
   }
  ]
 },
 {
  "id": "dbx",
  "track": "cloud",
  "code": "DB",
  "name": "Databricks",
  "text": "The lakehouse platform on any cloud: Delta, Unity Catalog, pipelines, MLflow and Mosaic AI.",
  "quests": [
   {
    "id": "dbxq1",
    "title": "The lakehouse on Databricks"
   },
   {
    "id": "dbxq2",
    "title": "Unity Catalog and data pipelines"
   },
   {
    "id": "dbxq3",
    "title": "ML and GenAI on Databricks"
   },
   {
    "id": "dbxb",
    "title": "Choosing a lakehouse platform",
    "boss": true
   }
  ]
 }
]
export const EXAMS: Exam[] = [{"id":"aws-saa","by":"AWS","code":"SAA-C03","name":"Solutions Architect – Associate","parts":[[30,["w6q3","w6q2","w12q1","awsq1"]],[26,["w5q2","w5q4","w4q2","w4q3","awsq2"]],[24,["w4q1","w2q2","w3q1","w3q3","w5q3"]],[20,["w6q1","w5q1","awsq2"]]]},{"id":"aws-aip","by":"AWS","code":"AIP-C01","name":"Generative AI Developer – Professional","parts":[[31,["w11q1","w3q4","ai1q2","awsq3","ai5q2"]],[26,["w11q4","ai3q1","ai3q2","ai4q1","awsq2","awsq3"]],[20,["ai1q3","w11q3","w12q1","w6q3"]],[12,["w11q2","ai5q3","w4q1","w10q3"]],[11,["ai2q1","ai2q2","ai2q3","w9q3","x:anth-evals"]]]},{"id":"az-ai103","by":"Azure","code":"AI-103","name":"Azure AI Apps and Agents Developer Associate","parts":[[27.5,["azq1","azq3","w6q3","ai1q1"]],[32.5,["w11q1","ai3q1","ai3q2","w11q4","azq3","ai1q3"]],[12.5,["x:ms-learn"]],[12.5,["x:ms-learn"]],[12.5,["w11q1","w3q4","azq3"]]]},{"id":"az-305","by":"Azure","code":"AZ-305","name":"Azure Solutions Architect Expert","parts":[[27.5,["azq1","w6q3","w9q1","w9q4","w12q1"]],[22.5,["w2q1","w2q4","w3q2","w3q3"]],[17.5,["w5q3","w5q4","w9q4"]],[32.5,["w6q2","azq2","w7q1","w4q3","w6q4","w5q2"]]]},{"id":"gcp-pca","by":"Google Cloud","code":"PCA","name":"Professional Cloud Architect","parts":[[25,["w5q1","w5q2","gcpq2","gcpq3","w6q1","w12q4"]],[17.5,["w6q2","w6q4","w7q1","gcpq1"]],[17.5,["w6q3","w12q1","gcpq1"]],[15,["w8q1","w8q4","w9q4","w12q4"]],[12.5,["w8q3","w7q3","w6q4"]],[12.5,["w9q1","w9q2","w9q3","w5q4"]]]},{"id":"gcp-pmle","by":"Google Cloud","code":"PMLE","name":"Professional Machine Learning Engineer","parts":[[13,["gcpq3","w11q1","x:g-skills"]],[14,["w10q1","w10q2","w3q3","gcpq3"]],[18,["ai5q1","w7q4","w10q2"]],[20,["w10q3","ai5q3","w7q2","w7q4"]],[22,["w10q1","w8q3","w8q4","w10q2"]],[13,["w10q4","ai2q3","w9q1"]]]},{"id":"dbx-de","by":"Databricks","code":"DE Associate","name":"Data Engineer Associate","parts":[[6,["dbxq1"]],[21,["dbxq2","w3q3","w4q4"]],[22,["dbxq1","w2q3","w3q3"]],[16,["dbxq2","w4q2"]],[10,["w8q3","w8q4","w8q1"]],[10,["w9q1","w2q2"]],[15,["dbxq2","w6q3"]]]},{"id":"dbx-genai","by":"Databricks","code":"GenAI Associate","name":"Generative AI Engineer Associate","parts":[[14,["ai1q1","ai3q1","w11q1"]],[14,["w11q1","ai5q2","w3q4"]],[30,["dbxq3","ai3q2","ai1q2","ai1q3","x:dbx-fund"]],[22,["dbxq3","w10q3","ai4q1"]],[8,["dbxq2","ai1q3","w12q1"]],[12,["ai2q1","ai2q2","ai2q3","w10q2"]]]},{"id":"claude-arch","by":"Anthropic","code":"CCAR-F","name":"Claude Certified Architect – Foundations","parts":[[27,["ai3q1","ai3q2","w11q4","x:anth-api"]],[18,["w11q4","ai3q3","x:anth-mcp"]],[20,["x:anth-cc"]],[20,["ai1q2","ai1q3"]],[15,["ai3q3","w11q2","ai2q1"]]]}]
