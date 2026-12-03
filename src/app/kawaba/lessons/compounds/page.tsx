import { Article } from "@/components/Article";
import { Callout } from "@/components/Callout";
import { Example } from "@/components/kawaba/Example";
import { LessonPager } from "@/components/kawaba/LessonPager";

export const metadata = {
  title: "words from parts",
};

function CompoundTable({ rows }: { rows: [word: string, literally: string, means: string][] }) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">word</th>
          <th scope="col">literally</th>
          <th scope="col">means</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([word, literally, means]) => (
          <tr key={word}>
            <td><strong>{word}</strong></td>
            <td>{literally}</td>
            <td>{means}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function KawabaLessonCompounds() {
  return (
    <Article>
      <h1>lesson 3 · words from parts</h1>
      <Example kawaba="alako ile apunga." translation="the child sees the dog." />
      <p>
        With only 110 roots, Kawaba doesn&rsquo;t have a separate root for &ldquo;dog&rdquo;, &ldquo;child&rdquo;, &ldquo;language&rdquo;, and the many other thousands of things people need to talk about. Instead, it builds them. This lesson shows you how, and once you&rsquo;ve got it, you&rsquo;ll be able to unpack most Kawaba words without a dictionary.
      </p>

      <h2>new roots</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">root</th>
            <th scope="col">idea</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["ga", "near, close"],
            ["ka", "kind, type, sort"],
            ["wa", "speak, say"],
            ["ba", "part, piece"],
            ["du", "big"],
            ["ko", "small"],
            ["ki", "know, understand"],
            ["so", "time"],
          ].map(([root, idea]) => (
            <tr key={root}>
              <td><strong>{root}</strong></td>
              <td>{idea}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>head first, then modifiers</h2>
      <p>
        A compound word is a prefix followed by a string of roots. The rule for reading it is simple:
      </p>
      <ol>
        <li>
          <strong>The first root is the head</strong>, telling you what kind of thing the word is about.
        </li>
        <li>
          <strong>Each root after is a modifier</strong>, narrowing down the meaning of the roots before it.
        </li>
      </ol>
      <Example kawaba="apunga." translation="dog" />
      <p>
        It&rsquo;s an animal, specifically an animal that&rsquo;s close to us. That&rsquo;s a <strong>dog</strong>: the first animal humans domesticated, and the one that&rsquo;s lived closest to people for the longest.
      </p>
      <p>
        Here are a few more, all built on <strong>la</strong> &ldquo;person&rdquo;:
      </p>
      <CompoundTable
        rows={[
          ["alako", "small person", "child"],
          ["aladu", "big person", "adult, elder"],
          ["alaki", "person who knows", "teacher, expert"],
          ["alawa", "person who speaks", "speaker"],
        ]}
      />
      <p>And a few built on other head roots:</p>
      <CompoundTable
        rows={[
          ["akawa", "kind of speaking", "language"],
          ["asoko", "small time", "a moment"],
          ["asodu", "big time", "an era, an age"],
          ["apunmin", "house animal", "pet"],
        ]}
      />
      <p>
        The head always comes first. This is the opposite order to English, where the important part of a compound comes <em>last</em>: a &ldquo;house dog&rdquo; is a kind of dog, and a &ldquo;dog house&rdquo; is a kind of house. Kawaba puts the important part up front, so when you hear a word you know what it&rsquo;s about straight away, and the details arrive afterwards.
      </p>
      <p>
        This order is important. If you accidentally switch the head and modifier, you might end up saying something completely different to what you meant:
      </p>
      <div className="flex flex-row flex-wrap justify-center gap-x-12">
        <Example kawaba="apunmin" translation="pet" />
        <Example kawaba="aminpun" translation="barn, stable, kennel" />
      </div>

      <h3>one prefix per word</h3>
      <p>
        Notice that the prefix only appears <strong>once</strong>, at the very front. The prefix belongs to the whole word, not to each root.
      </p>

      <h2>narrowing builds up</h2>
      <p>
        When a word has three or more roots, each new root narrows <strong>everything before it</strong>, not just the root next to it. Read left to right, adding one root at a time:
      </p>
      <CompoundTable
        rows={[
          ["aka", "a kind", "kind, type, variety"],
          ["akawa", "a kind of speaking", "language"],
          ["akawaba", "a kind of speaking of parts", "the language of parts"],
        ]}
      />
      <p>
        The <em>ba</em> doesn&rsquo;t modify <em>wa</em>, it modifies <em>kawa</em>, the whole word meaning language.
      </p>
      <Callout>
        <p>
          In Kawaba, the language is called <strong>akawaba</strong>, with the noun prefix. <em>Kawaba</em> without any prefix is just its name in English.
        </p>
      </Callout>

      <h2>several right answers</h2>
      <p>
        There&rsquo;s often more than one way to build a word depending on the context and how specific you want to be. Longer words are more specific, while shorter ones rely more on context. Over time, people may tend to settle on the <strong>shortest word that still makes sense</strong>.
      </p>
        
      <CompoundTable
        rows={[
          ["apun", "animal", "an animal"],
          ["apunga", "close animal", "a dog"],
          ["apungako", "small close animal", "a puppy"],
        ]}
      />
      <p>
        You also can&rsquo;t always guess a word just from knowing what it means. Plenty of compounds work like little riddles: once someone tells you the answer, it makes perfect sense, and you won&rsquo;t forget it. That&rsquo;s what makes a good Kawaba word.
      </p>

      <LessonPager slug="compounds" />
    </Article>
  );
}
