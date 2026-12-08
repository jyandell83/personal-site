import { useState } from "react";

export default function DemoButton() {
  const [count, setCount] = useState(0);
  return (
    <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
