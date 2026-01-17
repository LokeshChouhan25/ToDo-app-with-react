import { useEffect, useState } from "react";

export function App() {
  const [tag, setTag] = useState("famous");
  const [quote, setQuote] = useState(null);

  const lokesh = () => {
    fetch(`https://api.quotable.io/random?tags=${tag}`)
      .then(res => res.json())
      .then(data => setQuote(data));
  };

  return (
    <>
      <select onChange={e => setTag(e.target.value)}>
        <option value="famous">Famous</option>
        <option value="life">Life</option>
        <option value="motivational">Motivational</option>
        <option value="success">Success</option>
        <option value="technology">Technology</option>
        <option value="alone">Alone</option>
        <option value="love">Love</option>
      </select>

      <button onClick={lokesh}>Show</button>

      {quote && <h2>{tag.map(x=>(
        <h2>{x.content}</h2>
      ))}</h2>}
    </>
  );
}
