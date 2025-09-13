// app/page.tsx
"use client";

export function Greet({ name }: { name: number }) {
  return <h2>Hello {name} 👋</h2>;
}

export default function Greeting() {
  return (
    <div>
      <Greeting  />
      <Greeting />
    </div>
  );
}
