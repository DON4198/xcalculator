import { useState } from "react";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "=") {
      if (expression === "") {
        setResult("Error");
        return;
      }

      try {
        const evalResult = eval(expression);
        setResult(String(evalResult));
      } catch {
        setResult("Error");
      }
      return;
    }

    setExpression((prev) => prev + value);
  };

  return (
    <div>
      React Calculator <br/>
      <input type="text" value={expression} readOnly /> <br/>

      
      <div>{result}</div> <br/>

      
      <button onClick={() => handleClick("7")}>7</button>
      <button onClick={() => handleClick("8")}>8</button>
      <button onClick={() => handleClick("9")}>9</button>
      <button onClick={() => handleClick("/")}>/</button> <br/>

      <button onClick={() => handleClick("4")}>4</button>
      <button onClick={() => handleClick("5")}>5</button>
      <button onClick={() => handleClick("6")}>6</button>
      <button onClick={() => handleClick("*")}>*</button> <br/>

      <button onClick={() => handleClick("1")}>1</button>
      <button onClick={() => handleClick("2")}>2</button>
      <button onClick={() => handleClick("3")}>3</button>
      <button onClick={() => handleClick("-")}>-</button> <br/>

      <button onClick={() => handleClick("0")}>0</button>
      <button onClick={() => handleClick("C")}>C</button>
      <button onClick={() => handleClick("=")}>=</button>
      <button onClick={() => handleClick("+")}>+</button> <br/>
    </div>
  );
}

export default App;
