/**
 * Prices drawn as glass tubes, like the letters of the CCOLA logo: clear glass with a
 * grey edge, a white glint and small dark clamps. A lit copy (glowing CCOLA red) sits on
 * top; when the card gets .is-lit (see TubeLights) it flickers on like the intro, and on
 * cards with a set glow time (.tube-host--fades) it dims after that many seconds.
 *
 * Each character is a single-stroke path in a 100-unit-tall box; the layers below
 * stroke that same path at different widths and colours.
 */
const GLYPHS: Record<string, { w: number; d: string }> = {
  "0": { w: 62, d: "M31 12C47 12 54 30 54 50C54 72 46 88 31 88C15 88 8 72 8 50C8 28 15 12 31 12Z" },
  "1": { w: 44, d: "M12 26L28 12V88" },
  "2": { w: 62, d: "M9 30C11 18 20 12 31 12C44 12 52 21 52 32C52 48 34 62 9 88H55" },
  "3": { w: 62, d: "M9 22C14 15 21 12 30 12C43 12 50 20 50 29C50 40 41 46 27 47C45 47 54 55 54 68C54 81 43 88 29 88C19 88 12 85 7 79" },
  "4": { w: 64, d: "M42 88V12L7 64H57" },
  "5": { w: 62, d: "M50 12H17L13 46C20 41 26 39 33 39C47 39 54 50 54 63C54 79 43 88 29 88C19 88 12 85 7 79" },
  "6": { w: 62, d: "M47 16C42 13 37 12 32 12C15 12 8 31 8 55C8 77 17 88 31 88C45 88 54 79 54 65C54 50 45 41 31 41C19 41 11 48 8 56" },
  "7": { w: 60, d: "M7 12H53L24 88" },
  "8": { w: 62, d: "M31 47C18 47 11 40 11 29C11 18 20 12 31 12C42 12 51 18 51 29C51 40 44 47 31 47C17 47 8 56 8 68C8 81 18 88 31 88C44 88 54 81 54 68C54 56 45 47 31 47Z" },
  "9": { w: 62, d: "M53 43C49 52 41 57 31 57C17 57 9 47 9 34C9 21 18 12 31 12C46 12 54 23 54 42C54 67 45 88 24 88C18 88 13 86 9 83" },
  $: { w: 60, d: "M50 26C46 18 39 15 30 15C19 15 11 22 11 32C11 52 51 46 51 68C51 80 42 86 30 86C20 86 12 82 7 74M30 3V97" },
  ",": { w: 22, d: "M13 80C15 87 13 95 7 101" },
  ".": { w: 20, d: "M10 86V87" },
};

export function TubeText({ text, className }: { text: string; className?: string }) {
  const chars = [...text].filter((c) => GLYPHS[c]);
  const gap = 4;
  let x = 0;
  const placed = chars.map((c) => {
    const g = GLYPHS[c];
    const at = x;
    x += g.w + gap;
    return { c, at, d: g.d };
  });
  const width = Math.max(x - gap, 1);
  const layers = (
    <>
      {["tube__edge", "tube__glass", "tube__core"].map((cls) => (
        <g key={cls} className={cls}>
          {placed.map((p, i) => (
            <path key={i} d={p.d} transform={`translate(${p.at} 0)`} />
          ))}
        </g>
      ))}
      <g className="tube__shade" transform="translate(1.4 2)">
        {placed.map((p, i) => (
          <path key={i} d={p.d} transform={`translate(${p.at} 0)`} />
        ))}
      </g>
      <g className="tube__glint" transform="translate(-1.8 -2)">
        {placed.map((p, i) => (
          <path key={i} d={p.d} transform={`translate(${p.at} 0)`} />
        ))}
      </g>
      <g className="tube__clamps">
        {placed.map((p, i) => (
          <path key={i} d={p.d} transform={`translate(${p.at} 0)`} />
        ))}
      </g>
    </>
  );
  const viewBox = `-8 -6 ${width + 16} 114`;
  return (
    <span className={`tube-text${className ? ` ${className}` : ""}`}>
      <span className="visually-hidden">{text}</span>
      <svg className="tube-text__off" viewBox={viewBox} aria-hidden="true" focusable="false">
        {layers}
      </svg>
      <span className="tube-text__lit">
        <svg className="tube-text__on" viewBox={viewBox} aria-hidden="true" focusable="false">
          {layers}
        </svg>
      </span>
    </span>
  );
}
