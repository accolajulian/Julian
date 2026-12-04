/**
 * Renders a heading and, if it ends with a period, swaps that period for
 * CCOLA's red ball. The "." stays in the text for screen readers and copy/paste.
 */
export function RedDot({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>;
  const body = text.slice(0, -1);
  const cut = body.lastIndexOf(" ") + 1;
  return (
    <>
      {body.slice(0, cut)}
      <span className="nowrap">
        {body.slice(cut)}
        <span className="red-period">.</span>
      </span>
    </>
  );
}
