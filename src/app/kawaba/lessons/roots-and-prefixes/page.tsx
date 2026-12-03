import { Article } from "@/components/Article";
import { Callout } from "@/components/Callout";
import { Example } from "@/components/kawaba/Example";
import { Interlinear } from "@/components/kawaba/Interlinear";
import { LessonPager } from "@/components/kawaba/LessonPager";

export const metadata = {
  title: "roots and prefixes",
};

export default function KawabaLessonRootsAndPrefixes() {
  return (
    <Article>
      <h1>lesson 2 · roots and prefixes</h1>
      <Example kawaba="apun igin atun." translation="animals eat plants." />
      <p>
        This lesson covers the single most important idea in Kawaba: <strong>roots are not words</strong>. A root is a bare idea. To use it in a sentence you have to tell it what job to do, and you do that with a <strong>prefix</strong>.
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
          <tr>
            <td><strong>mi</strong></td>
            <td>me, us (first person)</td>
          </tr>
          <tr>
            <td><strong>to</strong></td>
            <td>you (second person)</td>
          </tr>
          <tr>
            <td><strong>lu</strong></td>
            <td>them, him, her, it (third person)</td>
          </tr>
          <tr>
            <td><strong>la</strong></td>
            <td>person</td>
          </tr>
          <tr>
            <td><strong>pun</strong></td>
            <td>animal</td>
          </tr>
          <tr>
            <td><strong>tun</strong></td>
            <td>plant</td>
          </tr>
          <tr>
            <td><strong>gin</strong></td>
            <td>consume: eat, drink</td>
          </tr>
          <tr>
            <td><strong>le</strong></td>
            <td>see</td>
          </tr>
          <tr>
            <td><strong>pan</strong></td>
            <td>sleep</td>
          </tr>
          <tr>
            <td><strong>sun</strong></td>
            <td>play</td>
          </tr>
          <tr>
            <td><strong>min</strong></td>
            <td>house</td>
          </tr>
        </tbody>
      </table>

      <h2>roots need a prefix</h2>
      <p>
        Take the root <strong>gin</strong>. On its own it isn&rsquo;t really a word. It&rsquo;s the bare <em>idea</em> of eating or drinking, without saying whether we&rsquo;re talking about a thing or an action. Add a prefix and it becomes one or the other:
      </p>
      <table>
        <tbody>
          <tr>
            <td><strong>a-</strong> + gin</td>
            <td><strong>agin</strong></td>
            <td>food, drink, a meal</td>
          </tr>
          <tr>
            <td><strong>i-</strong> + gin</td>
            <td><strong>igin</strong></td>
            <td>to eat, to drink</td>
          </tr>
        </tbody>
      </table>
      <p>
        The prefix <strong>a-</strong> makes a <strong>noun</strong>: a word for a thing, a person, a place or an idea.
      </p>
      <p>
        The prefix <strong>i-</strong> makes a <strong>verb</strong>: a word for something that happens or that someone does.
      </p>
      <p>
        Every ordinary word in Kawaba starts with exactly one of these prefixes. There are five altogether, one for each vowel, and you&rsquo;ll meet the other three over the next few lessons. For now, <em>a-</em> and <em>i-</em> will take us a long way.
      </p>
      <p>
        Any root can take any prefix. Some combinations are more useful than others, but they all mean something:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">root</th>
            <th scope="col">with a-</th>
            <th scope="col">with i-</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>pan</strong></td>
            <td><strong>apan</strong> sleep, a rest</td>
            <td><strong>ipan</strong> to sleep</td>
          </tr>
          <tr>
            <td><strong>sun</strong></td>
            <td><strong>asun</strong> a game, play, fun</td>
            <td><strong>isun</strong> to play</td>
          </tr>
          <tr>
            <td><strong>le</strong></td>
            <td><strong>ale</strong> sight, a view</td>
            <td><strong>ile</strong> to see, to watch</td>
          </tr>
          <tr>
            <td><strong>min</strong></td>
            <td><strong>amin</strong> a house, a home</td>
            <td><strong>imin</strong> to house, to shelter</td>
          </tr>
          <tr>
            <td><strong>pun</strong></td>
            <td><strong>apun</strong> an animal</td>
            <td></td>
          </tr>
          <tr>
            <td><strong>tun</strong></td>
            <td><strong>atun</strong> a plant, a tree</td>
            <td><strong>itun</strong> to plant, to grow (crops)</td>
          </tr>
          <tr>
            <td><strong>la</strong></td>
            <td><strong>ala</strong> a person, people</td>
            <td></td>
          </tr>
        </tbody>
      </table>

      <h3>the pronouns</h3>
      <p>
        The pronouns aren&rsquo;t a special category in Kawaba, they&rsquo;re ordinary roots that take the noun prefix:
      </p>
      <table>
        <tbody>
          <tr>
            <td><strong>ami</strong></td>
            <td>I, me, we, us</td>
          </tr>
          <tr>
            <td><strong>ato</strong></td>
            <td>you</td>
          </tr>
          <tr>
            <td><strong>alu</strong></td>
            <td>she, he, it, they</td>
          </tr>
        </tbody>
      </table>
      <p>
        Notice that <em>ami</em> covers both &ldquo;I&rdquo; and &ldquo;we&rdquo;, and <em>alu</em> covers &ldquo;she&rdquo;, &ldquo;he&rdquo;, &ldquo;it&rdquo; and &ldquo;they&rdquo;. Kawaba doesn&rsquo;t distinguish singular from plural, and doesn&rsquo;t care about gender. Lesson 6 explains why that&rsquo;s less of a problem than you&rsquo;d think.
      </p>

      <h2>your first sentences</h2>
      <p>
        Kawaba sentences go <strong>subject, verb, object</strong>, the same order as English:
      </p>
      <Example kawaba="apun igin atun." translation="animals eat plants." />
      <p>
        The subject (the one doing the thing) comes first, then the verb, then the object (the thing it&rsquo;s done to). That order is <strong>fixed</strong>. It never changes, and it&rsquo;s the only way to tell who&rsquo;s doing what to whom. Swap the nouns round and you swap the meaning:
      </p>
      <div className="flex flex-row flex-wrap justify-center gap-x-12">
        <Example kawaba="ala ile apun." translation="the person sees the animal." />
        <Example kawaba="apun ile ala." translation="the animal sees the person." />
      </div>
      <p>Some verbs don&rsquo;t need an object at all:</p>
      <div className="flex flex-row flex-wrap justify-center gap-x-12">
        <Example kawaba="ami ipan." translation="I'm sleeping." />
        <Example kawaba="alu isun." translation="they're playing." />
      </div>

      <h3>no articles</h3>
      <p>
        You&rsquo;ve probably noticed that Kawaba doesn&rsquo;t bother with &ldquo;the&rdquo; or &ldquo;a&rdquo;. <em>ala</em> is &ldquo;a person&rdquo;, &ldquo;the person&rdquo;, &ldquo;people&rdquo; or &ldquo;the people&rdquo;, depending on what makes sense. And when English says &ldquo;I <strong>am</strong> sleeping&rdquo;, Kawaba just says <em>ami ipan</em>, &ldquo;I sleep&rdquo;.
      </p>
      <Callout>
        <p>
          Kawaba does have a word for &ldquo;is&rdquo;, but it only appears in sentences like &ldquo;the dog is big&rdquo;, where there&rsquo;s no other verb. That&rsquo;s lesson 4.
        </p>
      </Callout>

      <h2>reading glosses</h2>
      <p>
        From now on, some examples will come with a gloss line underneath. Here&rsquo;s how to read one:
      </p>
      <Interlinear kawaba="apun igin atun" />
      <ul>
        <li>Each word in the top line lines up with its label below.</li>
        <li>The hyphens split the word into its pieces.</li>
        <li>
          <span className="smallcaps">N</span> means the noun prefix <em>a-</em>; <span className="smallcaps">V</span> means the verb prefix <em>i-</em>.
        </li>
        <li>
          The lowercase word is the root&rsquo;s keyword. It&rsquo;s a reminder of the root&rsquo;s core idea, not always the best translation. <em>gin</em> is glossed &ldquo;consume&rdquo; because it covers both eating and drinking.
        </li>
      </ul>
      <p>
        You don&rsquo;t have to use glosses yourself. They&rsquo;re there to make it obvious how each word is built.
      </p>

      <LessonPager slug="roots-and-prefixes" />
    </Article>
  );
}
