interface ClientNode {
  y: number;
  name: string;
  transport: string;
}

/** Rail geometry, kept in one place so the stubs and boxes cannot drift apart. */
const RAIL_X = 70;
const BOX_X = 110;
const BOX_RIGHT = 388;
const BOX_HEIGHT = 72;

const CLIENTS: ClientNode[] = [
  { y: 104, name: 'VS Code extension', transport: 'in-process' },
  { y: 216, name: 'CLI (npm)', transport: 'direct import' },
  { y: 328, name: 'JetBrains plugin', transport: 'NDJSON over stdio' },
];

/**
 * One generation engine, three clients. Drawn rather than described because the
 * shape of the dependency — everything points at the core, the core points at
 * nothing — is the whole argument.
 */
export function ArchitectureDiagram() {
  const lastStub = CLIENTS[CLIENTS.length - 1]!.y + BOX_HEIGHT / 2;

  return (
    <figure className="my-2">
      <svg
        viewBox="0 0 420 420"
        className="mx-auto w-full max-w-md"
        role="img"
        aria-labelledby="arch-title arch-desc"
      >
        <title id="arch-title">TabBuilder architecture</title>
        <desc id="arch-desc">
          A single Node.js core engine at the top connects downward to three clients: the VS
          Code extension in-process, the npm CLI by direct import, and the JetBrains plugin
          over an NDJSON protocol on stdio. The core depends on none of them.
        </desc>

        {/* Core */}
        <rect
          x="32"
          y="10"
          width="356"
          height="68"
          rx="6"
          className="fill-raised stroke-ink"
          strokeWidth="1.25"
        />
        <text x="52" y="40" className="fill-ink font-sans text-[15px] font-semibold">
          Core engine
        </text>
        <text x="52" y="60" className="fill-faint font-mono text-[10.5px]">
          Node.js · six-stage generation pipeline
        </text>

        {/* Vertical rail */}
        <line
          x1={RAIL_X}
          y1="78"
          x2={RAIL_X}
          y2={lastStub}
          className="stroke-rule"
          strokeWidth="1.25"
        />

        {CLIENTS.map(({ y, name, transport }) => {
          const mid = y + BOX_HEIGHT / 2;
          return (
            <g key={name}>
              {/* Stub from rail to box */}
              <line
                x1={RAIL_X}
                y1={mid}
                x2={BOX_X}
                y2={mid}
                className="stroke-rule"
                strokeWidth="1.25"
              />
              <circle cx={BOX_X} cy={mid} r="2.5" className="fill-accent" />

              <rect
                x={BOX_X}
                y={y}
                width={BOX_RIGHT - BOX_X}
                height={BOX_HEIGHT}
                rx="6"
                className="fill-paper stroke-rule"
                strokeWidth="1.25"
              />
              <text
                x={BOX_X + 20}
                y={y + 30}
                className="fill-ink font-sans text-[13.5px] font-medium"
              >
                {name}
              </text>
              <text
                x={BOX_X + 20}
                y={y + 50}
                className="fill-faint font-mono text-[10.5px]"
              >
                {transport}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
        Filesystem and user interaction sit behind interfaces, so the core imports no editor
        API. Each client supplies its own implementation — which is what made porting to
        IntelliJ a UI-layer job rather than a rewrite.
      </figcaption>
    </figure>
  );
}
