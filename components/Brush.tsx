/**
 * The original site's torn brush-stroke edge. It always sits inside its own
 * section (which clips it), painted in the colour of the neighbouring section,
 * so the two sections meet with a hand-made edge and never overlap.
 */
export function Brush({ edge, color }: { edge: "top" | "bottom"; color: string }) {
  return <span aria-hidden="true" className={`brush brush--${edge}`} style={{ backgroundColor: color }} />;
}
