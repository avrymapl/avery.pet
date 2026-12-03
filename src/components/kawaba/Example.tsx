import { Glyphs } from "@/components/kawaba/Glyphs";
import { getGlyphMarkup } from "@/lib/kawaba/glyphs";

// A Kawaba example: the Latin spelling, the glyphs (each shows its root's
// gloss on hover) and an English translation.
export function Example({ kawaba, translation }: { kawaba: string; translation: string }) {
  const glyphs = getGlyphMarkup();

  return (
    <div className="example">
      <p className="example-kawaba">{kawaba}</p>
      <Glyphs word={kawaba} glyphs={glyphs} />
      <p className="example-translation">{translation}</p>
    </div>
  );
}
