"use client";

import { useActionState } from "react";
import CountDisplay from "./CountDisplay";
import { increment } from "@/hooks/useIncrement";

const Counter: React.FC = () => {
  const [count, runIncrement, isPending] = useActionState(increment, 0);

  return (
    <form action={runIncrement}>
      <CountDisplay count={count} />
      <br />
      <button type="submit" name="command" disabled={isPending}>
        Increment
      </button>
    </form>
  );
};

export default Counter;
