// app/page.tsx
"use client";

import { useState } from "react";

export default function Hi() {
  const [count, setCount] = useState(0); // state
function clicker(){
    setCount(count + 1)
}  

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={clicker}>Increase</button>
    </div>
  );
}