"use client";

import { Suspense, useCallback, useState } from "react";

import { ShowCount } from "../use/ShowCount";

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  const refCallback = useCallback((node: HTMLDivElement) => {
    console.log("activation", node);
    return () => {
      console.log("cleanup", node);
    };
  }, []);

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <ShowCount count={Promise.resolve(count)} />
      </Suspense>
      <br />
      <div ref={refCallback}>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;
