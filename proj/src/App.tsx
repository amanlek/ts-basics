import React from "react";

type Props = {
  title: string
  count?: number;
}

const App = (props: Props) => {
  const unusedVar = 10;

  const handleClick = (value) => {
    console.log(value.toUpperCase());
  };

  return (
    <div>
      <h1>{props.title.toUpperCase()}</h1>
      <p>{props.count.toFixed(2)}</p>
      <button onClick={() => handleClick(123)}>Click</button>
    </div>
  );
};

export default App;