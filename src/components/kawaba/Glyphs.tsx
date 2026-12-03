import { MINUS, splitMorphemes } from "@/lib/kawaba/morphemes";
import { morphemeGlosses } from "@/lib/kawaba/dictionary";

// Tokens whose glyph file isn't named after the character itself, either
// because the filename can't contain it or because one character maps to two
// different glyphs depending on context.
const GLYPH_FILES: Record<string, string> = {
  ".": "period",
  "-": "hyphen",
  [MINUS]: "minus",
  "+": "plus",
};

// A name is a word starting with a capital letter (e.g. "Eweli").
const NAME = /([A-Z][a-zA-Z]*)/;

type Token = { name: string } | { morpheme: string };

// Splits text into morphemes and punctuation, except that names are kept
// whole so they can be written in the Latin alphabet instead of glyphs.
function tokenize(text: string): Token[] {
  return text
    .split(NAME)
    .flatMap((part, i): Token[] =>
      i % 2 === 1 ? [{ name: part }] : splitMorphemes(part).map((morpheme) => ({ morpheme })),
    );
}

export function Glyphs({ word, glyphs }: { word: string; glyphs: Record<string, string> }) {
  const tokens = tokenize(word);

  return (
    <span className="glyphs" aria-hidden>
      {tokens.map((item, index) => {
        if ("name" in item) {
          return (
            <span key={index} className="glyph-name">
              {item.name}
            </span>
          );
        }

        const token = item.morpheme;
        const markup = glyphs[GLYPH_FILES[token] ?? token];
        const gloss = morphemeGlosses[token];

        if (markup) {
          return (
            <span
              key={index}
              className="glyph"
              data-tooltip={gloss}
              dangerouslySetInnerHTML={{ __html: markup }}
            />
          );
        }

        return (
          <span key={index} className="glyph glyph-missing" data-tooltip={gloss}>
            {token}
          </span>
        );
      })}
    </span>
  );
}
