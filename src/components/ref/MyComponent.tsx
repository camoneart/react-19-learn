"use client";

import { useCallback, useState } from "react";

const MyComponent: React.FC = () => {
  const [count, setCount] = useState(0);
  const [showDiv, setShowDiv] = useState(true);
  const refCallback = useCallback((node: HTMLDivElement) => {
    console.log('activation', node);
    return () => {
      console.log('cleanup', node);
    };
  }, []);
  return (
    <>
      <button onClick={() => setShowDiv(!showDiv)}>Toggle Div</button>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      {showDiv && (
        <div ref={refCallback}>
          Count: {count}
        </div>
      )}
    </>
  );
};

// const MyComponent: React.FC = () => {
//   const [count, setCount] = useState(0);
//   const refCallback = useCallback((node: HTMLDivElement) => {
//     console.log("count", count, "node", node);
//   }, []);
//   return (
//     <div ref={refCallback}>
//       <div>{count}</div>
//       <button onClick={() => setCount((c) => c + 1)}>Increment</button>
//     </div>
//   );
// };

// const MyComponent: React.FC = () => {
//   const [count, setCount] = useState(0);
//   return (
//     <div ref={(node) => {
//       console.log(count, node);
//     }}>
//       <button onClick={() => setCount(c => c + 1)}>Increment</button>
//     </div>
//   );
// };

export default MyComponent;
