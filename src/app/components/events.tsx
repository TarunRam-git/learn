// app/page.tsx
"use client";

import { useState } from "react";

export default function Event() {
  const [text, setText] = useState("");
  

  return (
    <div>
      <input
        placeholder="Type something..."
        value={text}
        onChange={(e) => {setText(e.target.value)}} // event
      />
      <p>You typed: {text}</p>
    </div>
  );
}
