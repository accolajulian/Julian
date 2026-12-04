/**
 * Renders a heading and, if it ends with a period, swaps that period for
 * CCOLA's red ball. The "." stays in the text for screen readers and copy/paste.
 */
export function RedDot({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>;
  return (
    <>
      {text.slice(0, -1)}
      <span className="red-period">.</span>
    </>
  );
}
