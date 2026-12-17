import { useMemo, useState } from 'react';

type Modality = 'ultrasound' | 'tomography';

// Four-parameter logistic model representing non-resonant air-coupled ultrasonic
// acoustic transmission index across leaf dehydration (RWC 100% -> 68%).
function acousticIndex(rwc: number): number {
  const tlp = 86.2;
  const slope = 0.42;
  const minVal = 0.14;
  const maxVal = 0.94;
  return minVal + (maxVal - minVal) / (1 + Math.exp(-slope * (rwc - tlp)));
}

export function SensingPlate() {
  const [modality, setModality] = useState<Modality>('ultrasound');
  const [rwc, setRwc] = useState<number>(86);
  const [gasFraction, setGasFraction] = useState<number>(28);

  const sigmoidPath = useMemo(() => {
    const pts: string[] = [];
    const xStart = 44;
    const xEnd = 388;
    const yTop = 24;
    const yBottom = 154;

    for (let i = 0; i <= 64; i++) {
      const r = 100 - (i / 64) * 32; // 100% -> 68%
      const val = acousticIndex(r);
      const x = xStart + (i / 64) * (xEnd - xStart);
      const y = yBottom - val * (yBottom - yTop);
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Synthetic scatter points representing multi-leaf experimental observations
  const samplePoints = useMemo(() => {
    const offsets = [
      { r: 98.5, d: 0.015 },
      { r: 96.2, d: -0.02 },
      { r: 94.0, d: 0.025 },
      { r: 91.5, d: -0.015 },
      { r: 89.2, d: 0.03 },
      { r: 87.4, d: -0.022 },
      { r: 85.8, d: 0.018 },
      { r: 83.9, d: -0.028 },
      { r: 81.5, d: 0.02 },
      { r: 78.8, d: -0.018 },
      { r: 75.6, d: 0.014 },
      { r: 72.1, d: -0.012 },
      { r: 69.5, d: 0.01 },
    ];
    const xStart = 44;
    const xEnd = 388;
    const yTop = 24;
    const yBottom = 154;

    return offsets.map(({ r, d }) => {
      const t = (100 - r) / 32;
      const val = Math.max(0.06, Math.min(0.98, acousticIndex(r) + d));
      return {
        x: xStart + t * (xEnd - xStart),
        y: yBottom - val * (yBottom - yTop),
      };
    });
  }, []);

  // Current cursor coordinates on the sigmoid curve
  const cursorMetrics = useMemo(() => {
    const xStart = 44;
    const xEnd = 388;
    const yTop = 24;
    const yBottom = 154;
    const t = (100 - rwc) / 32;
    const val = acousticIndex(rwc);
    const cx = xStart + t * (xEnd - xStart);
    const cy = yBottom - val * (yBottom - yTop);
    const attenuationDb = (-2.4 - (1 - val) * 14.8).toFixed(1);
    const phaseState =
      rwc > 88.5
        ? 'Turgid state'
        : rwc >= 83.8
          ? 'Turgor loss transition'
          : 'Post-turgor dehydration';
    return { cx, cy, val, attenuationDb, phaseState };
  }, [rwc]);

  // Received 500 kHz windowed ultrasonic pulse waveform driven by current RWC
  const waveformPath = useMemo(() => {
    const pts: string[] = [];
    const amp = 0.24 + cursorMetrics.val * 0.72;
    const delayShift = (100 - rwc) * 0.75;
    for (let i = 0; i <= 120; i++) {
      const x = 16 + (i / 120) * 372;
      const center = 56 + delayShift * 0.35;
      const envelope = Math.exp(-Math.pow((i - center) / 14, 2));
      const carrier = Math.sin((i - center) * 0.92);
      const y = 34 - envelope * carrier * amp * 26;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [cursorMetrics.val, rwc]);

  // 16 ERT electrodes placed radially around pipe cross-section
  const electrodes = useMemo(() => {
    return Array.from({ length: 16 }, (_, idx) => {
      const angle = (idx / 16) * Math.PI * 2 - Math.PI / 2;
      const rOuter = 86;
      const rLabel = 100;
      return {
        num: idx + 1,
        x: 132 + Math.cos(angle) * rOuter,
        y: 112 + Math.sin(angle) * rOuter,
        lx: 132 + Math.cos(angle) * rLabel,
        ly: 112 + Math.sin(angle) * rLabel,
      };
    });
  }, []);

  // Reconstructed concentric conductivity mesh cells for swirling gas-liquid separator
  const coreRadius = useMemo(() => {
    // Gas core radius scales with square root of void fraction
    return 18 + Math.sqrt(gasFraction / 55) * 44;
  }, [gasFraction]);

  const controlValvePct = useMemo(() => {
    const target = 28;
    const err = gasFraction - target;
    return Math.max(15, Math.min(92, Math.round(52 + err * 1.35)));
  }, [gasFraction]);

  const tlpX = 44 + ((100 - 86.2) / 32) * (388 - 44);
  const tlpBandLeft = 44 + ((100 - 88.7) / 32) * (388 - 44);
  const tlpBandWidth = ((5.0) / 32) * (388 - 44);

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <p className="font-mono text-[11px] tracking-wide text-[#64748B]">
              {modality === 'ultrasound' ? 'Figure 1 · Air-Coupled Acoustics' : 'Figure 2 · Electrical Process Tomography'}
            </p>
            <h2 className="mt-0.5 font-serif text-lg font-medium text-[#0F172A]">
              {modality === 'ultrasound'
                ? 'Leaf Hydration & Turgor Loss Dynamics'
                : 'Inline Swirl Separator ERT Reconstruction'}
            </h2>
          </div>

          <div
            className="inline-flex items-center rounded-lg bg-[#F1F5F9] p-1"
            role="tablist"
            aria-label="Select sensing modality"
          >
            <button
              type="button"
              role="tab"
              aria-selected={modality === 'ultrasound'}
              onClick={() => setModality('ultrasound')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C] ${
                modality === 'ultrasound'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Ultrasonic
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modality === 'tomography'}
              onClick={() => setModality('tomography')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C] ${
                modality === 'tomography'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Tomography
            </button>
          </div>
        </div>

        {modality === 'ultrasound' ? (
          <div className="mt-4 space-y-4">
            {/* Sigmoid Hydration Curve SVG */}
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] p-3">
              <svg
                viewBox="0 0 408 182"
                className="h-auto w-full"
                role="img"
                aria-label="Sigmoid fit of non-resonant air-coupled ultrasonic response versus relative water content in potato leaves"
              >
                {/* Horizontal gridlines */}
                {[36, 75, 114, 154].map((y) => (
                  <line key={y} x1="44" y1={y} x2="388" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                ))}

                {/* ±2.5% RWC reference transition band */}
                <rect
                  x={tlpBandLeft}
                  y="24"
                  width={tlpBandWidth}
                  height="130"
                  fill="#1B3A5C"
                  fillOpacity="0.07"
                />
                <line
                  x1={tlpX}
                  y1="24"
                  x2={tlpX}
                  y2="154"
                  stroke="#1B3A5C"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={tlpX + 5}
                  y="35"
                  fill="#1B3A5C"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  TLP (±2.5% RWC)
                </text>

                {/* Axes */}
                <line x1="44" y1="24" x2="44" y2="154" stroke="#94A3B8" strokeWidth="1" />
                <line x1="44" y1="154" x2="388" y2="154" stroke="#94A3B8" strokeWidth="1" />

                {/* Experimental sample points */}
                {samplePoints.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="2.6"
                    fill="#64748B"
                    fillOpacity="0.55"
                  />
                ))}

                {/* Fitted sigmoid curve */}
                <path d={sigmoidPath} fill="none" stroke="#1B3A5C" strokeWidth="2.2" />

                {/* Interactive cursor */}
                <line
                  x1={cursorMetrics.cx}
                  y1={cursorMetrics.cy}
                  x2={cursorMetrics.cx}
                  y2="154"
                  stroke="#2563EB"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={cursorMetrics.cx}
                  cy={cursorMetrics.cy}
                  r="5"
                  fill="#FFFFFF"
                  stroke="#2563EB"
                  strokeWidth="2.2"
                />

                {/* Axis labels */}
                <text x="44" y="170" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  100%
                </text>
                <text x="150" y="170" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  90%
                </text>
                <text x="260" y="170" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  80%
                </text>
                <text x="364" y="170" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  68%
                </text>
                <text
                  x="216"
                  y="180"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Relative Water Content (RWC)
                </text>
                <text
                  x="13"
                  y="92"
                  textAnchor="middle"
                  transform="rotate(-90 13 92)"
                  fill="#475569"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Acoustic Index
                </text>
              </svg>
            </div>

            {/* Received pulse preview */}
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] px-3 py-2">
              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span className="font-mono">Air-coupled transmission · 250–900 kHz PZT-5A</span>
                <span className="font-mono tabular-nums text-[#0F172A]">
                  {cursorMetrics.attenuationDb} dB
                </span>
              </div>
              <svg viewBox="0 0 404 68" className="mt-1 h-12 w-full" aria-hidden="true">
                <line x1="16" y1="34" x2="388" y2="34" stroke="#CBD5E1" strokeWidth="1" />
                <path d={waveformPath} fill="none" stroke="#1B3A5C" strokeWidth="1.6" />
              </svg>
            </div>

            {/* Interactive slider */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="rwc-slider" className="font-medium text-[#334155]">
                  Inspect leaf hydration state
                </label>
                <span className="font-mono tabular-nums text-[#1B3A5C]">
                  {rwc}% RWC · {cursorMetrics.phaseState}
                </span>
              </div>
              <input
                id="rwc-slider"
                type="range"
                min={68}
                max={100}
                step={1}
                value={rwc}
                onChange={(e) => setRwc(Number(e.target.value))}
                className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#E2E8F0] accent-[#1B3A5C]"
              />
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {/* 16-Electrode ERT Cross-Section SVG */}
            <div className="grid grid-cols-1 items-center gap-4 rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] p-4 sm:grid-cols-[1.25fr_1fr]">
              <svg
                viewBox="0 0 264 224"
                className="mx-auto h-auto w-full max-w-[240px]"
                role="img"
                aria-label="16-electrode electrical resistance tomography cross-section of a swirling gas-liquid separator"
              >
                {/* Outer liquid conductivity field */}
                <circle cx="132" cy="112" r="82" fill="#DCE6F2" stroke="#1B3A5C" strokeWidth="1.5" />
                {/* Intermediate shear mixing ring */}
                <circle
                  cx="132"
                  cy="112"
                  r={Math.min(78, coreRadius + 14)}
                  fill="#9FB8D6"
                  fillOpacity="0.45"
                />
                {/* Reconstructed mesh rings */}
                {[28, 48, 66].map((r) => (
                  <circle
                    key={r}
                    cx="132"
                    cy="112"
                    r={r}
                    fill="none"
                    stroke="#1B3A5C"
                    strokeOpacity="0.16"
                    strokeWidth="0.75"
                  />
                ))}
                {/* Radial mesh spokes */}
                {[0, 45, 90, 135].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <line
                      key={deg}
                      x1={132 - Math.cos(rad) * 82}
                      y1={112 - Math.sin(rad) * 82}
                      x2={132 + Math.cos(rad) * 82}
                      y2={112 + Math.sin(rad) * 82}
                      stroke="#1B3A5C"
                      strokeOpacity="0.14"
                      strokeWidth="0.75"
                    />
                  );
                })}
                {/* Reconstructed central gas vortex core (low conductivity) */}
                <circle
                  cx="132"
                  cy="112"
                  r={coreRadius}
                  fill="#FFFFFF"
                  stroke="#2563EB"
                  strokeWidth="1.8"
                />
                <text
                  x="132"
                  y="110"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Gas core
                </text>
                <text
                  x="132"
                  y="122"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  α = {gasFraction}%
                </text>

                {/* 16 peripheral electrodes */}
                {electrodes.map((el) => (
                  <g key={el.num}>
                    <circle cx={el.x} cy={el.y} r="3" fill="#1B3A5C" />
                    {el.num % 2 === 1 && (
                      <text
                        x={el.lx}
                        y={el.ly + 3}
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize="7.5"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        E{el.num}
                      </text>
                    )}
                  </g>
                ))}
              </svg>

              {/* Quantitative telemetry readout */}
              <div className="space-y-3 border-t border-[#E2E8F0] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <div>
                  <p className="text-xs text-[#64748B]">Vortex diameter ratio (d/D)</p>
                  <p className="font-mono text-lg font-medium tabular-nums text-[#0F172A]">
                    {(coreRadius / 82).toFixed(2)}
                  </p>
                </div>
                <div className="border-t border-[#E2E8F0] pt-2.5">
                  <p className="text-xs text-[#64748B]">Closed-loop pickup valve</p>
                  <p className="font-mono text-lg font-medium tabular-nums text-[#1B3A5C]">
                    {controlValvePct}% open
                  </p>
                </div>
                <div className="border-t border-[#E2E8F0] pt-2.5">
                  <p className="text-xs text-[#64748B]">Sensor architecture</p>
                  <p className="text-xs text-[#334155]">
                    16-electrode ERT · Fast resistivity reconstruction
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive void fraction control */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="gas-slider" className="font-medium text-[#334155]">
                  Adjust inline gas void fraction (α)
                </label>
                <span className="font-mono tabular-nums text-[#1B3A5C]">
                  {gasFraction}% gas · {100 - gasFraction}% liquid
                </span>
              </div>
              <input
                id="gas-slider"
                type="range"
                min={10}
                max={55}
                step={1}
                value={gasFraction}
                onChange={(e) => setGasFraction(Number(e.target.value))}
                className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#E2E8F0] accent-[#1B3A5C]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Archival figure caption */}
      <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-serif text-xs italic leading-relaxed text-[#64748B]">
        {modality === 'ultrasound'
          ? 'Illustrative model of non-resonant air-coupled ultrasonic hydration dynamics in potato leaves (sigmoid R² = 0.968–0.997 across 17 leaves; Research Square preprint, 2026).'
          : 'Illustrative 2D ERT cross-section of a swirling gas–liquid inline separator supporting closed-loop control (Sensors, 2020 & 2022; H2020 TOMOCON).'}
      </p>
    </div>
  );
}
