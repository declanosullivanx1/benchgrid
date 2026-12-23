// Benchgrid Canonical Seed Catalog & Defensive Normalizer
// UUIDv7: 01a2a519-c820-7ebd-adbe-c6f970d39304
// SemVer: 10.0.0
// Timestamp: 2026-12-23T22:51:00Z

export const SEED_CATALOG = [
  {
    slug: 'taskpulse-cli',
    name: 'TaskPulse CLI',
    summary: 'Terminal task runner with JSON output and local SQLite state.',
    stage: 'Live',
    accessState: 'Open Access',
    readinessNote: 'Production ready. Validated on Linux and macOS.',
    targetUrl: 'https://example.com/taskpulse',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Direct run via shell executable.',
      customer: 'Self-hosted evaluation with zero telemetry.',
      soloDev: 'Reference pattern for embedded SQLite in CLI applications.'
    },
    stageHistory: [
      { stage: 'Beta', transitionedUtc: '2026-08-01T00:00:00Z', notes: 'Public CLI beta released.' },
      { stage: 'Live', transitionedUtc: '2026-11-15T00:00:00Z', notes: 'v1.0.0 official release tagged.' }
    ],
    builds: [
      { buildId: 'tp-101', releasedUtc: '2026-11-15T00:00:00Z', version: '1.0.0', metadataStatus: 'OK' }
    ]
  },
  {
    slug: 'doc-synthesizer',
    name: 'DocSynthesizer',
    summary: 'Automated Markdown and OpenAPI documentation generator.',
    stage: 'Live',
    accessState: 'Open Access',
    readinessNote: 'Stable release v2.4 with high automated test coverage.',
    targetUrl: 'https://example.com/docsynth',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Web GUI and CLI options available.',
      customer: 'Self-hosted Docker container with zero telemetry.',
      soloDev: 'Plugs directly into GitHub Actions or GitLab pipelines.'
    },
    stageHistory: [
      { stage: 'Beta', transitionedUtc: '2026-06-15T00:00:00Z' },
      { stage: 'Live', transitionedUtc: '2026-09-01T00:00:00Z' }
    ],
    builds: [
      { buildId: 'ds-240', releasedUtc: '2026-09-01T00:00:00Z', version: '2.4.0', metadataStatus: 'OK' }
    ]
  },
  {
    slug: 'packet-sniffer-wasm',
    name: 'PacketSniffer WASM',
    summary: 'In-browser pcap file inspector running WebAssembly dissecting packets.',
    stage: 'Live',
    accessState: 'Open Access',
    readinessNote: 'Runs 100% locally in browser memory without sending data to servers.',
    targetUrl: 'https://example.com/packetsniffer',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Drag and drop pcap files to inspect network packets.',
      customer: 'Complies with air-gapped data retention mandates.',
      soloDev: 'Demonstrates Rust to WebAssembly memory-mapped file parsing.'
    },
    stageHistory: [
      { stage: 'Prototype', transitionedUtc: '2026-04-12T00:00:00Z' },
      { stage: 'Live', transitionedUtc: '2026-10-30T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'sqlite-explorer',
    name: 'SQLite Explorer Pro',
    summary: 'Web database management studio for SQLite with vector search visualization.',
    stage: 'Live',
    accessState: 'Gated',
    readinessNote: 'Production release; requires valid license key or local token.',
    targetUrl: 'https://example.com/sqlite-explorer',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Graphical user interface for browsing tables and executing queries.',
      customer: 'Enterprise multi-seat license required.',
      soloDev: 'Community edition available on GitHub.'
    },
    stageHistory: [
      { stage: 'Beta', transitionedUtc: '2026-05-10T00:00:00Z' },
      { stage: 'Live', transitionedUtc: '2026-10-01T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'agent-canvas',
    name: 'AgentCanvas',
    summary: 'Visual node graph editor for orchestrating deterministic multi-agent workflows.',
    stage: 'Beta',
    accessState: 'Gated',
    readinessNote: 'Invite-only beta; sandbox databases reset weekly.',
    targetUrl: 'https://example.com/agentcanvas',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Visual drag-and-drop workflow builder.',
      customer: 'Early evaluation for business process automation.',
      soloDev: 'Extensible via custom JSON worker schemas.'
    },
    stageHistory: [
      { stage: 'Prototype', transitionedUtc: '2026-05-15T00:00:00Z' },
      { stage: 'Beta', transitionedUtc: '2026-09-10T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'devops-radar',
    name: 'DevOps Radar',
    summary: 'Lightweight static status dashboard aggregating release webhooks.',
    stage: 'Beta',
    accessState: 'Open Access',
    readinessNote: 'Public beta release; seeking performance feedback.',
    targetUrl: 'https://example.com/devopsradar',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Real-time build status display for team monitoring screens.',
      customer: 'Zero infrastructure cost; deploys as static HTML.',
      soloDev: 'Modular webhook receiver architecture.'
    },
    stageHistory: [
      { stage: 'Prototype', transitionedUtc: '2026-06-01T00:00:00Z' },
      { stage: 'Beta', transitionedUtc: '2026-10-18T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'matrix-db-proxy',
    name: 'Matrix DB Proxy',
    summary: 'Connection pooling reverse proxy with transparent read-write splitting.',
    stage: 'Beta',
    accessState: 'Open Access',
    readinessNote: 'Beta stage; benchmarking connection latency under high concurrency.',
    targetUrl: 'https://example.com/matrixdb',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Transparent network drop-in proxy.',
      customer: 'Reduces database licensing costs by sharing pools.',
      soloDev: 'Written in Go; easy to run in local Docker.'
    },
    stageHistory: [
      { stage: 'Concept', transitionedUtc: '2026-03-01T00:00:00Z' },
      { stage: 'Beta', transitionedUtc: '2026-11-01T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'pulsegrid-sensor',
    name: 'PulseGrid Sensor Feed',
    summary: 'Edge telemetry collector for industrial IoT sensors. Target currently offline.',
    stage: 'Prototype',
    accessState: 'Unspecified',
    readinessNote: 'Unspecified',
    targetUrl: 'https://example.com/pulsegrid-offline',
    linkHealth: 'unreachable',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Unspecified',
      customer: 'Unspecified',
      soloDev: 'Hardware serial protocol decoder specification.'
    },
    stageHistory: [
      { stage: 'Concept', transitionedUtc: '2026-04-01T00:00:00Z' },
      { stage: 'Prototype', transitionedUtc: '2026-08-15T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'edge-cache-mesh',
    name: 'EdgeCache Mesh',
    summary: 'Peer-to-peer asset distribution layer for local area network build artifacts.',
    stage: 'Prototype',
    accessState: 'Open Access',
    readinessNote: 'Early prototype working on Linux LAN environments.',
    targetUrl: 'https://example.com/edgecache',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Accelerates build times across local networks.',
      customer: 'Cuts continuous integration egress bandwidth.',
      soloDev: 'Uses mDNS for local zero-configuration discovery.'
    },
    stageHistory: [
      { stage: 'Concept', transitionedUtc: '2026-07-01T00:00:00Z' },
      { stage: 'Prototype', transitionedUtc: '2026-10-10T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'voice-bridge-rs',
    name: 'VoiceBridge RS',
    summary: 'Ultra-low latency audio transcoding bridge for WebRTC conferencing.',
    stage: 'Prototype',
    accessState: 'Invite Only',
    readinessNote: 'Internal developer sandbox; access granted by maintainer invitation.',
    targetUrl: 'https://example.com/voicebridge',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Runs as a native background audio daemon.',
      customer: 'Evaluated for real-time customer support calling.',
      soloDev: 'Rust audio bindings with SIMD acceleration.'
    },
    stageHistory: [
      { stage: 'Prototype', transitionedUtc: '2026-09-01T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'tensor-embed-micro',
    name: 'TensorEmbed Micro',
    summary: 'Quantized 1-bit embedding models designed for microcontrollers with 256KB RAM.',
    stage: 'Concept',
    accessState: 'Open Access',
    readinessNote: 'Research stage; paper preprint and algorithmic proof of concept available.',
    targetUrl: 'https://example.com/tensorembed',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Pre-compiled C library for Arduino and ESP32 microcontrollers.',
      customer: 'Edge intelligence with zero server cloud cost.',
      soloDev: 'Clean room implementation of quantized matrix multiplication.'
    },
    stageHistory: [
      { stage: 'Concept', transitionedUtc: '2026-10-01T00:00:00Z' }
    ],
    builds: []
  },
  {
    slug: 'quantum-sim-lite',
    name: 'QuantumSim Lite',
    summary: 'Pedagogical 8-qubit statevector simulator with visual Bloch sphere widgets.',
    stage: 'Concept',
    accessState: 'Internal',
    readinessNote: 'Initial exploratory design document and interactive simulation.',
    targetUrl: 'https://example.com/quantumsim',
    linkHealth: 'healthy',
    lastCheckedUtc: '2026-12-23T22:51:00Z',
    audienceFit: {
      endUser: 'Educational tool for learning quantum circuit composition.',
      customer: 'Internal training module for coursework.',
      soloDev: 'Pure TypeScript matrix math implementation with zero dependencies.'
    },
    stageHistory: [
      { stage: 'Concept', transitionedUtc: '2026-11-20T00:00:00Z' }
    ],
    builds: []
  }
];

/**
 * Normalizes entry data according to DEF-02.
 */
export function normalizeCatalogEntry(raw) {
  const stage = raw.stage || 'Custom';
  const customStageLabel = stage === 'Custom' ? (raw.customStageLabel || 'Unspecified') : undefined;

  return {
    slug: (raw.slug || 'unspecified-slug').trim(),
    name: (raw.name || 'Unspecified Entry').trim(),
    summary: (raw.summary || 'Unspecified').trim(),
    stage: stage,
    ...(customStageLabel ? { customStageLabel } : {}),
    accessState: raw.accessState || 'Unspecified',
    readinessNote: raw.readinessNote || 'Unspecified',
    targetUrl: raw.targetUrl || undefined,
    linkHealth: raw.linkHealth || 'unchecked',
    lastCheckedUtc: raw.lastCheckedUtc || null,
    audienceFit: {
      endUser: (raw.audienceFit && raw.audienceFit.endUser) || 'Unspecified',
      customer: (raw.audienceFit && raw.audienceFit.customer) || 'Unspecified',
      soloDev: (raw.audienceFit && raw.audienceFit.soloDev) || 'Unspecified'
    },
    stageHistory: Array.isArray(raw.stageHistory) ? raw.stageHistory : [],
    builds: Array.isArray(raw.builds) ? raw.builds : []
  };
}
