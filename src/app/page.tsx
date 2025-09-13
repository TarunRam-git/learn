// app/page.tsx
"use client";
import Hi from "./components/state" ;
import Event from "./components/events";
import Greet from "./components/props";

export default function Page() {
  return (
    <div>
      
      <Hi />
      <Event />
    </div>
  );
}
