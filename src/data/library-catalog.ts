import type { Locale } from "@/i18n/translations";

export type LibraryModuleKind = "skill" | "subagent";

export interface LibraryCatalogItem {
  /** Unique CLI slug used in `npx skillops-cli@latest add <slug>` */
  slug: string;
  /** Module type: "skill" or "subagent" */
  kind: LibraryModuleKind;
  /** Semantic version badge */
  version: string;
  /** Domain track displayed on the card header */
  track: string;
  /**
   * Searchable & clickable tags (without the '#' prefix).
   * Any tag added here automatically appears in the Library tag filter bar!
   * Tip: include macro tags ("frontend", "backend", "security", "ai", "devops")
   * alongside specific tech tags ("mcp", "dotenv", "react", etc.).
   */
  tags: string[];
  /** Concise, human-readable summary for each supported language */
  summary: Record<Locale, string>;
}

/**
 * ============================================================================
 * SKILLOPS LIBRARY CATALOG REGISTRY
 * ============================================================================
 * Curated registry of production-ready Skills and isolated Subagents
 * maintained in the canonical SkillOps catalog.
 * ============================================================================
 */
export const LIBRARY_CATALOG: LibraryCatalogItem[] = [
  // --------------------------------------------------------------------------
  // TRACK: ai-engineering (Skills)
  // --------------------------------------------------------------------------
  {
    slug: "mcp-architect",
    kind: "skill",
    version: "v1.0.0",
    track: "ai-engineering",
    tags: ["ai", "backend", "mcp", "fastmcp", "json-rpc", "typescript", "python"],
    summary: {
      en: "Design, implement, and audit Model Context Protocol (MCP) servers and FastMCP tools with strict JSON-RPC stdio hygiene and typed schemas.",
      "pt-BR":
        "Projete, implemente e audite servidores Model Context Protocol (MCP) e ferramentas FastMCP com higiene estrita de stdio JSON-RPC e schemas tipados.",
      es: "Diseña, implementa y audita servidores Model Context Protocol (MCP) y herramientas FastMCP con estricta higiene de stdio JSON-RPC y esquemas tipados."
    }
  },
  {
    slug: "postgres-semantic-search",
    kind: "skill",
    version: "v1.0.0",
    track: "ai-engineering",
    tags: ["ai", "postgres", "pgvector", "semantic-search", "rag", "hybrid-search", "embeddings", "sql"],
    summary: {
      en: "Implement and audit PostgreSQL semantic and hybrid search pipelines with pgvector, full-text search, BM25, and cross-encoder reranking.",
      "pt-BR":
        "Implemente e audite pipelines de busca semântica e híbrida no PostgreSQL com pgvector, busca textual, BM25 e reranking cross-encoder.",
      es: "Implementa y audita pipelines de búsqueda semántica e híbrida en PostgreSQL con pgvector, búsqueda de texto completo, BM25 y reranking cross-encoder."
    }
  },
  {
    slug: "prompt-injection-guard",
    kind: "skill",
    version: "v1.0.0",
    track: "ai-engineering",
    tags: ["security", "ai", "llm-security", "prompt-injection", "guardrails", "rag"],
    summary: {
      en: "Audit LLM prompts and agent loops to prevent untrusted input concatenation into system instructions, delimiter injection, and unsafe execution sinks.",
      "pt-BR":
        "Audite prompts de LLM e loops de agentes para evitar concatenação de dados não confiáveis em instruções de sistema, injeção de delimitadores e sinks inseguros.",
      es: "Audita prompts de LLM y bucles de agentes para prevenir la concatenación de datos no confiables en instrucciones del sistema, inyección de delimitadores y sinks inseguros."
    }
  },
  {
    slug: "structured-output-schema-guard",
    kind: "skill",
    version: "v1.0.0",
    track: "ai-engineering",
    tags: ["ai", "json-schema", "structured-outputs", "mcp-tools", "validation", "pydantic", "zod"],
    summary: {
      en: "Audit JSON Schemas, strict model outputs, and MCP tool input schemas for additionalProperties guards, required key parity, and bounded lengths.",
      "pt-BR":
        "Audite JSON Schemas, outputs estruturados estritos e schemas de ferramentas MCP para travas additionalProperties, paridade de chaves obrigatórias e limites.",
      es: "Audita JSON Schemas, salidas estructuradas estrictas y esquemas de herramientas MCP para additionalProperties, paridad de claves requeridas y límites."
    }
  },
  {
    slug: "gemini-logo-remover",
    kind: "skill",
    version: "v1.0.0",
    track: "ai-engineering",
    tags: ["ai", "image-processing", "opencv", "watermark-removal", "inpainting", "python"],
    summary: {
      en: "Remove Gemini star logos, corner badges, and synthetic image watermarks from AI-generated visual assets using deterministic OpenCV Telea inpainting.",
      "pt-BR":
        "Remova logos de estrelas do Gemini, badges e marcas d'água de imagens geradas por IA usando inpainting determinístico com OpenCV Telea.",
      es: "Elimina logotipos de estrellas de Gemini, distintivos y marcas de agua de imágenes generadas por IA mediante inpainting determinista con OpenCV Telea."
    }
  },

  // --------------------------------------------------------------------------
  // TRACK: arch-quality (Skills)
  // --------------------------------------------------------------------------
  {
    slug: "design-taste-frontend",
    kind: "skill",
    version: "v1.0.0",
    track: "arch-quality",
    tags: ["frontend", "design-system", "art-direction", "typography", "palette", "ui-ux", "anti-slop"],
    summary: {
      en: "Eliminate generic AI-generated slop aesthetics with researched art directions, typographic pairings, deliberate palettes, and curated blueprints from 247 award-winning sites.",
      "pt-BR":
        "Elimine estéticas genéricas geradas por IA com direções de arte pesquisadas, pares tipográficos, paletas intencionais e layouts de 247 sites premiados.",
      es: "Elimina estéticas genéricas generadas por IA con direcciones de arte investigadas, tipografía emparejada, paletas deliberadas y planos de 247 sitios galardonados."
    }
  },
  {
    slug: "web-quality-audit",
    kind: "skill",
    version: "v1.0.0",
    track: "arch-quality",
    tags: ["frontend", "web-quality", "lighthouse", "accessibility", "seo", "core-web-vitals", "performance"],
    summary: {
      en: "Conduct evidence-led web quality audits covering Core Web Vitals (LCP, INP, CLS), WCAG accessibility, technical SEO, and agentic browsing readiness.",
      "pt-BR":
        "Conduza auditorias de qualidade web orientadas a evidências cobrindo Core Web Vitals (LCP, INP, CLS), acessibilidade WCAG, SEO técnico e prontidão para agentes.",
      es: "Realiza auditorías de calidad web guiadas por evidencias que cubren Core Web Vitals (LCP, INP, CLS), accesibilidad WCAG, SEO técnico y preparación para navegación de agentes."
    }
  },
  {
    slug: "env-secrets-guard",
    kind: "skill",
    version: "v1.0.0",
    track: "arch-quality",
    tags: ["security", "backend", "devops", "dotenv", "secrets"],
    summary: {
      en: "Prevent credential leaks before commit by scanning for hardcoded API keys, unignored .env files, and missing .env.example templates.",
      "pt-BR":
        "Previna vazamento de credenciais antes do commit detectando chaves de API hardcoded, arquivos .env rastreados pelo Git e falta de .env.example.",
      es: "Previene fugas de credenciales antes del commit detectando claves de API hardcoded, archivos .env rastreados por Git y plantillas .env.example faltantes."
    }
  },
  {
    slug: "nextjs-security-headers-auditor",
    kind: "skill",
    version: "v1.0.0",
    track: "arch-quality",
    tags: ["security", "frontend", "nextjs", "react", "security-headers", "server-actions", "app-router"],
    summary: {
      en: "Audit Next.js App Router applications for missing HTTP security headers, NEXT_PUBLIC_ credential leaks, dangerous SVG CSPs, and unauthenticated Server Actions.",
      "pt-BR":
        "Audite aplicações Next.js App Router contra ausência de headers HTTP de segurança, vazamento de credenciais em NEXT_PUBLIC_, SVG inseguro e Server Actions sem auth.",
      es: "Audita aplicaciones Next.js App Router para detectar encabezados HTTP de seguridad faltantes, fugas de credenciales NEXT_PUBLIC_, SVG inseguro y Server Actions sin autenticar."
    }
  },
  {
    slug: "sql-migration-safety-guard",
    kind: "skill",
    version: "v1.0.0",
    track: "arch-quality",
    tags: ["backend", "sql", "migrations", "postgresql", "alembic", "database", "zero-downtime"],
    summary: {
      en: "Detect non-concurrent index locks, destructive DROP TABLE/TRUNCATE statements, and NOT NULL column additions without defaults before running database migrations.",
      "pt-BR":
        "Detecte locks por índices não-concorrentes, comandos DROP/TRUNCATE destrutivos e colunas NOT NULL sem default antes de rodar migrações de banco.",
      es: "Detecta bloqueos de índices no concurrentes, DROP/TRUNCATE destructivos y columnas NOT NULL sin valor por defecto antes de ejecutar migraciones de base de datos."
    }
  },

  // --------------------------------------------------------------------------
  // TRACK: python-backend (Skills)
  // --------------------------------------------------------------------------
  {
    slug: "fastapi-async-guard",
    kind: "skill",
    version: "v1.0.0",
    track: "python-backend",
    tags: ["backend", "python", "fastapi", "async", "pydantic", "performance"],
    summary: {
      en: "Audit FastAPI async route handlers for event-loop blocking I/O calls, untyped dependencies, and Pydantic v2 validation hygiene.",
      "pt-BR":
        "Audite rotas assíncronas do FastAPI contra chamadas síncronas bloqueantes no event loop, dependências sem tipagem e higiene de schemas Pydantic v2.",
      es: "Audita rutas asíncronas de FastAPI contra llamadas síncronas bloqueantes en el event loop, dependencias sin tipado e higiene de esquemas Pydantic v2."
    }
  },
  {
    slug: "pydantic-v2-boundary-guard",
    kind: "skill",
    version: "v1.0.0",
    track: "python-backend",
    tags: ["backend", "python", "pydantic-v2", "fastapi", "validation", "migration"],
    summary: {
      en: "Catch deprecated Pydantic v1 patterns, migrate to field_validator and model_config, and enforce extra='forbid' on strict API payload boundaries.",
      "pt-BR":
        "Identifique padrões depreciados do Pydantic v1, migre para field_validator e model_config, e garanta extra='forbid' em fronteiras estritas de payload.",
      es: "Detecta patrones obsoletos de Pydantic v1, migra a field_validator y model_config, y aplica extra='forbid' en límites estrictos de payloads de API."
    }
  },
  {
    slug: "pytest-fixture-auditor",
    kind: "skill",
    version: "v1.0.0",
    track: "python-backend",
    tags: ["backend", "python", "pytest", "testing", "fixtures", "ci-reliability"],
    summary: {
      en: "Audit pytest suites for session-to-function ScopeMismatch bugs, fixture yield teardowns missing try/finally, flaky sleep calls, and overly broad exceptions.",
      "pt-BR":
        "Audite testes pytest para erros de ScopeMismatch, fixtures yield sem try/finally, chamadas time.sleep instáveis e assertions excessivamente genéricas.",
      es: "Audita suites de pytest para fallos de ScopeMismatch, teardowns de fixtures sin try/finally, llamadas time.sleep inestables y aserciones genéricas de excepción."
    }
  },

  // --------------------------------------------------------------------------
  // TRACK: token-economy (Skills)
  // --------------------------------------------------------------------------
  {
    slug: "context-budget-profiler",
    kind: "skill",
    version: "v1.0.0",
    track: "token-economy",
    tags: ["ai", "tokens", "context-engineering", "performance", "audit", "optimization"],
    summary: {
      en: "Profile repository Startup Token Tax across CLAUDE.md, AGENTS.md, IDE rule folders, and MCP schemas to eliminate context window bloat.",
      "pt-BR":
        "Analise o Startup Token Tax do repositório em CLAUDE.md, AGENTS.md, pastas de regras de IDEs e schemas MCP para eliminar desperdício de contexto.",
      es: "Analiza el Startup Token Tax del repositorio en CLAUDE.md, AGENTS.md, carpetas de reglas de IDEs y esquemas MCP para eliminar el exceso de contexto."
    }
  },
  {
    slug: "json-schema-compactor",
    kind: "skill",
    version: "v1.0.0",
    track: "token-economy",
    tags: ["ai", "tokens", "json-schema", "mcp-tools", "prompt-tokens", "optimization"],
    summary: {
      en: "Compact MCP tool input schemas and function declarations by trimming verbose descriptions, pruning redundant examples, and flattening nested structures.",
      "pt-BR":
        "Compacte schemas de entrada de ferramentas MCP e funções LLM encurtando descrições prolixas, podando exemplos redundantes e achatando nós profundos.",
      es: "Compacta esquemas de entrada de herramientas MCP y declaraciones de funciones recortando descripciones extensas, podando ejemplos redundantes y aplanando estructuras."
    }
  },
  {
    slug: "skill-token-budget-lint",
    kind: "skill",
    version: "v1.0.0",
    track: "token-economy",
    tags: ["ai", "tokens", "skillops", "subagents", "context-budget", "lint"],
    summary: {
      en: "Enforce strict line limits, Level 1 description word budgets, and subagent tool isolation constraints across SKILL.md and SUBAGENT.md manifests.",
      "pt-BR":
        "Valide limites rígidos de linhas, orçamentos de palavras em descrições de Nível 1 e isolamento de ferramentas em manifestos SKILL.md e SUBAGENT.md.",
      es: "Aplica límites estrictos de líneas, presupuestos de palabras en descripciones de Nivel 1 y aislamiento de herramientas en manifiestos SKILL.md e SUBAGENT.md."
    }
  },

  // --------------------------------------------------------------------------
  // SUBAGENTS (Isolated Specialists)
  // --------------------------------------------------------------------------
  {
    slug: "context-scout",
    kind: "subagent",
    version: "v1.0.0",
    track: "exploration",
    tags: ["architecture", "ai", "read-only", "cartography", "exploration"],
    summary: {
      en: "Read-only codebase cartographer running in an isolated context window to map entrypoints, call graphs, and exact file line ranges.",
      "pt-BR":
        "Cartógrafo de código somente leitura executado em uma janela de contexto isolada para mapear entrypoints, call graphs e intervalos exatos de linhas.",
      es: "Cartógrafo de código de solo lectura ejecutado en una ventana de contexto aislada para mapear entrypoints, call graphs y rangos exactos de líneas."
    }
  },
  {
    slug: "security-diff-reviewer",
    kind: "subagent",
    version: "v1.0.0",
    track: "security",
    tags: ["security", "ai", "read-only", "code-review", "owasp"],
    summary: {
      en: "Read-only security specialist running in an isolated context window to audit diffs for OWASP vulnerabilities, secret leaks, and trust-boundary regressions.",
      "pt-BR":
        "Especialista de segurança somente leitura em janela de contexto isolada para auditar diffs contra vulnerabilidades OWASP, vazamento de segredos e regressões de fronteira.",
      es: "Especialista de seguridad de solo lectura en ventana de contexto aislada para auditar diffs contra vulnerabilidades OWASP, fugas de secretos y regresiones de frontera."
    }
  },
  {
    slug: "api-contract-verifier",
    kind: "subagent",
    version: "v1.0.0",
    track: "contracts",
    tags: ["api", "contracts", "typescript", "pydantic", "read-only", "backend", "frontend"],
    summary: {
      en: "Read-only cross-stack contract auditor comparing backend schemas (Pydantic/FastAPI) against frontend clients (Zod/TypeScript) to catch payload drift.",
      "pt-BR":
        "Auditor de contratos somente leitura comparando schemas de backend (Pydantic/FastAPI) com clientes frontend (Zod/TypeScript) para detectar drift de payload.",
      es: "Auditor de contratos de solo lectura que compara esquemas de backend (Pydantic/FastAPI) con clientes frontend (Zod/TypeScript) para detectar desalineaciones."
    }
  },
  {
    slug: "dead-code-and-bloat-scout",
    kind: "subagent",
    version: "v1.0.0",
    track: "code-hygiene",
    tags: ["architecture", "cleanup", "refactoring", "token-economy", "read-only"],
    summary: {
      en: "Read-only codebase hygiene analyst auditing repositories for unused exports, orphaned helper modules, duplicated logic, and oversized instruction files.",
      "pt-BR":
        "Analista de higiene somente leitura identificando exports não utilizados, módulos órfãos, código duplicado e arquivos de instrução hipertrofiados.",
      es: "Analista de higiene de solo lectura que audita repositorios en busca de exports sin uso, módulos huérfanos, código duplicado y archivos de instrucciones excesivos."
    }
  },
  {
    slug: "dependency-supply-chain-auditor",
    kind: "subagent",
    version: "v1.0.0",
    track: "supply-chain",
    tags: ["security", "supply-chain", "github-actions", "dependencies", "read-only", "devops"],
    summary: {
      en: "Read-only security analyst inspecting manifests, lockfiles, and GitHub Actions workflows for unpinned actions, unsafe install hooks, and supply-chain risks.",
      "pt-BR":
        "Analista de segurança somente leitura inspecionando manifests, lockfiles e workflows do GitHub Actions para ações sem pin SHA, hooks inseguros e riscos na cadeia.",
      es: "Analista de seguridad de solo lectura que inspecciona manifiestos, lockfiles y workflows de GitHub Actions buscando acciones sin fijar, scripts inseguros y riesgos."
    }
  },
  {
    slug: "test-failure-triager",
    kind: "subagent",
    version: "v1.0.0",
    track: "testing",
    tags: ["testing", "triage", "debugging", "token-economy", "read-only"],
    summary: {
      en: "Read-only triage analyst clustering noisy test failure logs across pytest, Vitest, or Jest to isolate root assertions and pinpoint exact broken lines.",
      "pt-BR":
        "Analista de triagem somente leitura agrupando logs ruidosos de testes (pytest, Vitest, Jest) para isolar a causa raiz e apontar as linhas exatas com falha.",
      es: "Analista de triaje de solo lectura que agrupa registros ruidosos de pruebas en pytest, Vitest o Jest para aislar aserciones raíz y señalar líneas afectadas."
    }
  }
];
