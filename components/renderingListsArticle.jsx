import { CodeBlock, Preview, InfoBox, PageHeader, Summary } from "./shared";

export default function RenderingListsArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="React"
        icon="📋"
        title="Rendering Lists"
        lead="You will often want to display multiple similar components from a collection of data. You can use JavaScript array methods like map() and filter() with React to manipulate and render arrays of data."
      />

      {/* Section 1 — Rendering data from arrays */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>Rendering data from arrays</h2>
        </div>
        <p>
          You can use the <code>map()</code> array method to transform an array of data into an array of React components.
        </p>

        <CodeBlock label="jsx">
{`const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist'
];

function List() {
  const listItems = people.map(person => <li>{person}</li>);
  return <ul>{listItems}</ul>;
}`}
        </CodeBlock>

        <Preview>
          <SimpleListDemo />
        </Preview>
      </section>

      {/* Section 2 — Filtering arrays */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Filtering arrays of items</h2>
        </div>
        <p>
          Let's say you want a way to only show people whose profession is 'chemist'. You can use JavaScript's <code>filter()</code> method to return just those people.
        </p>

        <CodeBlock label="jsx">
{`const people = [
  { id: 0, name: 'Creola', profession: 'mathematician' },
  { id: 1, name: 'Mario', profession: 'chemist' },
  { id: 2, name: 'Mohammad', profession: 'physicist' },
  { id: 3, name: 'Percy', profession: 'chemist' }
];

function ChemistsList() {
  const chemists = people.filter(person => person.profession === 'chemist');
  const listItems = chemists.map(person => (
    <li key={person.id}>{person.name}</li>
  ));
  return <ul>{listItems}</ul>;
}`}
        </CodeBlock>

        <Preview>
          <ChemistsListDemo />
        </Preview>
      </section>

      {/* Section 3 — Keeping list items in order */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>Keeping list items in order with key</h2>
        </div>
        <p>
          You need to give each array item a <code>key</code> — a string or a number that uniquely identifies it among other items in that array. Keys tell React which array item each component corresponds to.
        </p>

        <CodeBlock label="jsx">
{`<li key={person.id}>...</li>`}
        </CodeBlock>

        <InfoBox>
          <strong>Note:</strong> JSX elements directly inside a <code>map()</code> call always need keys!
        </InfoBox>
      </section>

      {/* Section 4 — Rules of keys */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>Rules of keys</h2>
        </div>
        <p>
          Here are some important rules to keep in mind when choosing keys:
        </p>
        <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
          <li style={{ marginBottom: '8px' }}><strong>Keys must be unique among siblings.</strong> However, it's okay to use the same keys for JSX nodes in different arrays.</li>
          <li><strong>Keys must not change</strong> or that defeats their purpose! Don't generate them while rendering (e.g., <code>Math.random()</code>).</li>
        </ul>
      </section>

      <Summary items={[
        "How to move data out of components and into data structures like arrays and objects.",
        "How to generate sets of similar components with JavaScript's map().",
        "How to create arrays of filtered items with JavaScript's filter().",
        "Why and how to set key on each component in a collection so React can keep track of each of them even if their position or data changes."
      ]} />
    </div>
  );
}

/* --- Supporting Components --- */

function SimpleListDemo() {
  const people = [
    'Creola Katherine Johnson: mathematician',
    'Mario José Molina-Pasquel Henríquez: chemist',
    'Mohammad Abdus Salam: physicist'
  ];
  return (
    <ul style={{ paddingLeft: '20px', color: 'var(--text-primary)' }}>
      {people.map((person, index) => <li key={index}>{person}</li>)}
    </ul>
  );
}

function ChemistsListDemo() {
  const people = [
    { id: 0, name: 'Creola Katherine Johnson', profession: 'mathematician' },
    { id: 1, name: 'Mario José Molina-Pasquel Henríquez', profession: 'chemist' },
    { id: 2, name: 'Mohammad Abdus Salam', profession: 'physicist' },
    { id: 3, name: 'Percy Lavon Julian', profession: 'chemist' }
  ];
  const chemists = people.filter(person => person.profession === 'chemist');
  return (
    <ul style={{ paddingLeft: '20px', color: 'var(--text-primary)' }}>
      {chemists.map(person => (
        <li key={person.id}>{person.name} ({person.profession})</li>
      ))}
    </ul>
  );
}
