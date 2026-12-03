import { Article } from "@/components/Article";
import { Callout } from "@/components/Callout";
import { Example } from "@/components/kawaba/Example";
import { LessonPager } from "@/components/kawaba/LessonPager";

export const metadata = {
  title: "sounds and spelling",
};

export default function KawabaLessonSounds() {
  return (
    <Article>
      <h1>lesson 1 · sounds and spelling</h1>
      <Example kawaba="jemu!" translation="hello!" />
      <p>
        Kawaba is spelled exactly the way it sounds. Every letter has one sound, and every sound has one letter. Once you&rsquo;ve got through this lesson, you can read anything aloud correctly.
      </p>

      <h2>the letters</h2>
      <p>
        Kawaba uses <strong>17 letters</strong>: 12 consonants and 5 vowels.
      </p>
      <h3>consonants</h3>
      <p>
        The consonants of Kawaba are pronounced the same way as in English, except for <em>j</em>, which is always the <em>y</em> of <em>yes</em> and never the <em>j</em> of <em>jump</em>.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th scope="col">labial</th>
            <th scope="col">coronal</th>
            <th scope="col">dorsal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">nasal</th>
            <td>m</td>
            <td>n</td>
            <td></td>
          </tr>
          <tr>
            <th scope="row" rowSpan={2}>plosive</th>
            <td>p /pʰ/</td>
            <td>t /tʰ/</td>
            <td>k /kʰ/</td>
          </tr>
          <tr>
            <td>b</td>
            <td>d</td>
            <td>ɡ</td>
          </tr>
          <tr>
            <th scope="row">fricative</th>
            <td></td>
            <td>s</td>
            <td></td>
          </tr>
          <tr>
            <th scope="row">approximant</th>
            <td>w</td>
            <td>l</td>
            <td>j</td>
          </tr>
        </tbody>
      </table>

      <h3>vowels</h3>
      <p>
        If you know Spanish, Japanese, Italian or Toki Pona, these are the same five vowels. They&rsquo;re always pronounced fully and are never reduced to &ldquo;uh&rdquo;, even in unstressed syllables. There are no long vowels and no diphthongs, and Kawaba has no tones.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th scope="col">front</th>
            <th scope="col">central</th>
            <th scope="col">back</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">close</th>
            <td>i</td>
            <td></td>
            <td>u</td>
          </tr>
          <tr>
            <th scope="row">mid</th>
            <td>e /e̞/</td>
            <td></td>
            <td>o /o̞/</td>
          </tr>
          <tr>
            <th scope="row">open</th>
            <td></td>
            <td>a /ä/</td>
            <td></td>
          </tr>
        </tbody>
      </table>
      <Callout>
        <p>
          The semivowels <strong>j</strong> and <strong>w</strong> are shorter and involve a glide to the following vowel, while the vowels <strong>/i/</strong> and <strong>/u/</strong> are longer and remain stable.
        </p>
      </Callout>

      <h2>syllables</h2>
      <p>Every Kawaba syllable follows the same template:</p>
      <p className="centred">
        <span>
          (consonant) + <strong>vowel</strong> + (n)
        </span>
      </p>
      <p>
        The vowel is the only required part of syllable. This means that there are no consonant clusters except after <em>n</em>, which is the only consonant that can appear at the end of a syllable.
      </p>

      <h3>the special letter n</h3>
      <p>
        <em>n</em> is the odd one out in the alphabet, and that&rsquo;s deliberate. It has a job none of the other consonants share.
      </p>
      <ul>
        <li>
          <strong>It&rsquo;s the only consonant that can close a syllable.</strong>
        </li>
        <li>
          <strong>It only ever begins a grammatical word, never a root.</strong>
        </li>
      </ul>
      <p>
        You&rsquo;ll see why this matters in lesson 3. For now, just enjoy the fact that you can spot a grammar word from its first letter.
      </p>
      <Callout>
        <p>
          At the end of a syllable, <strong>n</strong> tends to shift towards the next consonant, the same way English &ldquo;i<strong>n</strong>put&rdquo; and &ldquo;co<strong>n</strong>gress&rdquo; do: <em>apunga</em> comes out as <em>a-pung-ga</em>. You don&rsquo;t need to think about it. The spelling never changes, and a plain <em>n</em> is always fine.
        </p>
      </Callout>

      <h2>stress</h2>
      <p>
        Every ordinary Kawaba word has exactly <strong>one main stress</strong>, and you can almost always find it on the <strong>second syllable</strong>.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">word</th>
            <th scope="col">said</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>akawaba</strong></td>
            <td>a-<strong>KA</strong>-wa-ba</td>
          </tr>
          <tr>
            <td><strong>apunga</strong></td>
            <td>a-<strong>PUN</strong>-ga</td>
          </tr>
          <tr>
            <td><strong>ibegin</strong></td>
            <td>i-<strong>BE</strong>-gin</td>
          </tr>
        </tbody>
      </table>
      <Callout>
        <p>
          Stress actually occurs on the first root after the prefix, which you&rsquo;ll understand properly in the next lesson. In ordinary words, that&rsquo;s always the second syllable.
        </p>
      </Callout>
      <p>
        Grammar words like <em>na</em> and <em>nen</em> have no stress at all. They lean onto the word that comes after them, a bit like English &ldquo;the&rdquo; or &ldquo;of&rdquo;.
      </p>

      <h3>words don&rsquo;t melt together</h3>
      <p>
        When one word ends in a vowel and the next starts with one, say <strong>both</strong> vowels. Don&rsquo;t merge them or let them slide into each other:
      </p>
      <p className="centred">
        <span>
          <strong>apunga igin</strong> → <em>a-pun-ga</em> · <em>i-gin</em>
        </span>
      </p>
      <Callout>
        <p>
          Stress is your friend when people talk fast. One stressed syllable means one word, so if you hear two beats, you&rsquo;ve heard two words.
        </p>
      </Callout>

      <h2>capitals and punctuation</h2>
      <p>
        The only words that ever get a capital letter are <strong>names</strong> and sentences start with a lowercase letter. They also end with a full stop, question mark or exclamation mark, just like in English:
      </p>
      <Example
        kawaba="ala Eweli ipan."
        gloss="N-person Avery V-sleep."
        translation="Avery is sleeping."
      />
      <p>
        Commas are used to separate clauses and certain elements in a sentence. You&rsquo;ll meet the two places they show up in lessons 9 and 12.
      </p>

      <h2>your first word</h2>
      <Example kawaba="jemu!" translation="hello!" />
      <p>
        <em>jemu</em> is built from two roots: <em>je</em> &ldquo;feel&rdquo; and <em>mu</em> &ldquo;good&rdquo;. A greeting is &ldquo;a good feeling&rdquo;! You&rsquo;ll meet both roots properly later in the course. For now, it&rsquo;s a handy way to say hello.
      </p>

      <LessonPager slug="sounds" />
    </Article>
  );
}
