"use client";
import React, { useState } from "react";
import Button from "@/components/Button";

const CountDisplay2 = () => {
  const [count, setCount] = useState(0);

  const formAction = async () => {
    console.log("count", count);
    await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count: count + 1}),
    });
    setCount(count + 1);
  };

  return (
    <>
      <form action={formAction}>
        <div>{count}</div>
        <br />
        <Button type="submit">
          Increment count
        </Button>
      </form>
    </>
  );
};

export default CountDisplay2;
