"use client";

import Image from "next/image";
import React, {useState} from "react"

export default function Home() {
  const [count, setCount] = useState(0);
 function incrementCount() {
    setCount(count + 1);
    console.log("Count is", count);
 }
  return (
    <>
  <h1 className="text-3xl font-bold underline">Hello World!</h1>

  <button onClick={incrementCount}>Count is {count}</button>
    </>
  );
}
