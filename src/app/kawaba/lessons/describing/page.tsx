import { Article } from "@/components/Article";
import { Example } from "@/components/kawaba/Example";
import { LessonPager } from "@/components/kawaba/LessonPager";

export const metadata = {
  title: "describing things",
};

// Examples side by side, wrapping onto separate lines on narrow screens.
function Examples({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-row flex-wrap justify-center gap-x-12">{children}</div>;
}

export default function KawabaLessonDescribing() {
  return (
    <Article>
      <h1>lesson 4 · describing things</h1>
      <Example kawaba="apunga emi i emu." translation="my dog is good." />
      <p>
        Time for a third prefix. This one makes words that describe other words, and it unlocks Kawaba&rsquo;s word for &ldquo;is&rdquo;, possessives like &ldquo;my&rdquo; and &ldquo;your&rdquo;, and names.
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
            ["mu", "good"],
            ["pu", "bad"],
            ["mun", "love"],
            ["ken", "hot, warm"],
            ["win", "cold, cool"],
            ["san", "fast"],
            ["pon", "new"],
            ["kon", "soft, gentle"],
            ["gon", "water"],
          ].map(([root, idea]) => (
            <tr key={root}>
              <td><strong>{root}</strong></td>
              <td>{idea}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>the prefix e-</h2>
      <p>
        The prefix <strong>e-</strong> turns a root into a <strong>qualifier</strong>, a describing word. It does the job of English adjectives (and, as you&rsquo;ll see in a moment, adverbs too).
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">root</th>
            <th scope="col">qualifier</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["du", "edu", "big"],
            ["mu", "emu", "good"],
            ["san", "esan", "fast"],
            ["gon", "egon", "wet"],
            ["mun", "emun", "beloved, dear"],
          ].map(([root, qualifier, meaning]) => (
            <tr key={root}>
              <td><strong>{root}</strong></td>
              <td>
                <strong>{qualifier}</strong> {meaning}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Qualifiers go <strong>after</strong> the word they describe:
      </p>
      <Examples>
        <Example kawaba="apunga edu" translation="a big dog" />
        <Example kawaba="agon ewin" translation="cold water" />
      </Examples>
      <p>You can even stack as many as you like:</p>
      <Example kawaba="apunga edu ekon" translation="a big, soft dog" />

      <h3>qualifiers describe actions too</h3>
      <p>
        Kawaba doesn&rsquo;t distinguish adjectives from adverbs. A qualifier after a verb describes <em>how</em> the action happens:
      </p>
      <Examples>
        <Example kawaba="apunga igin esan." translation="the dog eats quickly." />
        <Example kawaba="alu iwa ekon." translation="they speak gently." />
      </Examples>

      <h3>compound or qualifier?</h3>
      <p>
        You might wonder how <strong>aladu</strong> &ldquo;adult&rdquo; differs from <strong>ala edu</strong> &ldquo;a big person&rdquo;. The compound names a <strong>kind</strong> of thing: adulthood is a category, and <em>aladu</em> is the word for it. The qualifier just <strong>describes</strong> this particular person. An <em>aladu</em> can be tiny, while an <em>ala edu</em> is big, whatever their age.
      </p>
      <p>
        Compare <em>asodu</em> &ldquo;an era&rdquo; with <em>aso edu</em> &ldquo;a long while&rdquo;. A compound is a word you&rsquo;d look up in a dictionary. A noun with a qualifier is a description you make up on the spot.
      </p>

      <h2>the copula i</h2>
      <p>
        So far every sentence has had a verb. But what about &ldquo;the dog is big&rdquo;? There&rsquo;s no action in that. For sentences like this, Kawaba uses the verb prefix <strong><em>i</em> on its own</strong>, with no root attached. This is the copula, Kawaba&rsquo;s word for &ldquo;is&rdquo;:
      </p>
      <Example kawaba="apunga i edu." translation="the dog is big." />
      <p>
        The <em>i</em> is <strong>not optional</strong>. Without it, you don&rsquo;t have a sentence, just a description:
      </p>
      <table>
        <tbody>
          <tr>
            <td><strong>apunga edu</strong></td>
            <td>a big dog (a noun phrase)</td>
          </tr>
          <tr>
            <td><strong>apunga i edu.</strong></td>
            <td>the dog is big. (a sentence)</td>
          </tr>
        </tbody>
      </table>
      <p>
        Use <em>i</em> any time you&rsquo;d use &ldquo;is&rdquo;, &ldquo;am&rdquo;, or &ldquo;are&rdquo; in English:
      </p>
      <Examples>
        <Example kawaba="agon i ewin." translation="the water is cold." />
        <Example kawaba="ami i ala." translation="I am a person." />
        <Example kawaba="apunga i emu." translation="dogs are good." />
      </Examples>

      <h2>my, your, their</h2>
      <p>The possessive words are just the pronoun roots with the qualifier prefix:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">pronoun</th>
            <th scope="col">possessive</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["ami", "I, we", "emi", "my, our"],
            ["ato", "you", "eto", "your"],
            ["alu", "she, he, it, they", "elu", "her, his, its, their"],
          ].map(([pronoun, pronounMeaning, possessive, possessiveMeaning]) => (
            <tr key={pronoun}>
              <td>
                <strong>{pronoun}</strong> {pronounMeaning}
              </td>
              <td>
                <strong>{possessive}</strong> {possessiveMeaning}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Like every other qualifier, they go after the noun:</p>
      <Examples>
        <Example kawaba="apunga emi" translation="my dog" />
        <Example kawaba="amin eto i epon." translation="your house is new." />
      </Examples>
      <p>
        And they work after <em>i</em> as well:
      </p>
      <Example kawaba="agin i emi." translation="the food is mine." />

      <h2>names</h2>
      <p>
        Names are special in Kawaba. Apart from exclamations like <em>jemu!</em>, they&rsquo;re the only words without a prefix, and they&rsquo;re always written with a capital letter. Instead of standing alone, a name acts like a <strong>qualifier</strong>, sitting right after a noun that describes the kind of thing is being named:
      </p>
      <Example kawaba="apunga Eweli i emu." translation="the dog Avery is good." />

      <h3>your name in Kawaba</h3>
      <p>Names from other languages get adjusted to fit Kawaba&rsquo;s sounds:</p>
      <ol>
        <li>
          <strong>Swap each sound for the closest Kawaba one.</strong> Keep every consonant, don&rsquo;t drop any.
        </li>
        <li>
          <strong>Break up any consonant clusters by adding a vowel.</strong> Copy the vowel that comes just <em>before</em>. At the very start of a name, where there&rsquo;s nothing before, copy the vowel that comes <em>after</em>.
        </li>
      </ol>
      <table>
        <thead>
          <tr>
            <th scope="col">name</th>
            <th scope="col">becomes</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Avery", "Eweli"],
            ["Justice", "Jasitisi"],
            ["Christoph", "Kilisitopo"],
          ].map(([name, kawaba]) => (
            <tr key={name}>
              <td>{name}</td>
              <td><strong>{kawaba}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Since only <em>n</em> can end a syllable, almost every name ending in a consonant picks up an extra final vowel.
      </p>

      <LessonPager slug="describing" />
    </Article>
  );
}
