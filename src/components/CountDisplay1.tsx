"use client";
import React, {
  startTransition,
  useActionState,
  useState,
  useTransition,
} from "react";
import Button from "@/components/Button";

const CountDisplay1 = () => {
  // const [count, setCount] = useState(0);
  // const [isPending, startTransition] = useTransition();
  const [count, increment, isPending] = useActionState(async (currentCount) => {
    await fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "GET",
    });
    return currentCount + 1;
  }, 10);

  console.log(isPending);

  const handleClick = () => {
    startTransition(() => {
      increment();
    });
  };

  return (
    <>
      <form action="formAction">
        <div>{count}</div>
        <br />
        <Button onClick={handleClick} disabled={isPending}>
          Increment count
        </Button>
      </form>
    </>
  );
};

export default CountDisplay1;
