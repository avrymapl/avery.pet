import { generateGloss } from "@/lib/kawaba/dictionary";

// Glosses set grammatical labels (N, V, 1, ...) in small caps.
function renderGloss(gloss: string) {
  return gloss.split(/([-.\s]+)/).map((part, i) =>
    /^[A-Z0-9]*[A-Z][A-Z0-9]*$/.test(part) ? (
      <span key={i} className="smallcaps">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// A word-by-word interlinear gloss: each Kawaba word stacked over its gloss,
// so the two lines visibly line up. Used where a lesson explains how glosses
// are read; ordinary examples use <Example>.
export function Interlinear({ kawaba }: { kawaba: string }) {
  const words = kawaba.split(/\s+/).filter(Boolean);

  return (
    <div className="interlinear">
      {words.map((word, i) => (
        <span key={i} className="interlinear-word">
          <span className="interlinear-kawaba">{word}</span>
          <span className="interlinear-gloss">{renderGloss(generateGloss(word))}</span>
        </span>
      ))}
    </div>
  );
}
