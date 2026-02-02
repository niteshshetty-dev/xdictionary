import { useState } from "react";

export default function Dictionary() {
  const [word, setWord] = useState("");
  const [defination, setDefinition] = useState("");

  const dictionary = [
    {
      word: "React",
      meaning: "A JavaScript library for building user interfaces.",
    },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." },
  ];

  const handleSearch = () => {
    const result = dictionary.find(
      (item) => item.word.toLowerCase() === word.toLowerCase(),
    );
    if (result) {
      setDefinition(result.meaning);
    } else {
      setDefinition("Word not found in the dictionary.");
    }
  };

  return (
    <>
      <input
        type="text"
        value={word}
        onChange={(event) => setWord(event.target.value)}
      />
      <button type="button" onClick={handleSearch}>
        Search
      </button>
      <h3>Definition:</h3>
      <p>{defination}</p>
    </>
  );
}
