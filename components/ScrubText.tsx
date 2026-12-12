import { Fragment } from "react";

/**
 * Word-by-word scroll reveal (reference: Splitting "words" on grandecharte.co).
 * Words are plain inline spans, so the sentence still reads normally for screen
 * readers and search. Wrap a word in *asterisks* to give it the hand-drawn underline.
 */
export function ScrubText({ text, as: Tag = "p", className }: { text: string; as?: "p" | "h2" | "h3"; className?: string }) {
  const words = text.split(" ");
  return (
    <Tag className={className} data-scrub>
      {words.map((w, i) => {
        const marked = /^\*.+\*[.,]?$/.test(w);
        const clean = w.replace(/\*/g, "");
        return (
          <Fragment key={i}>
            {marked ? (
              <span className="w scribble">
                {clean}
                <span aria-hidden="true" className="scribble__line" />
              </span>
            ) : (
              <span className="w">{clean}</span>
            )}
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
