"use client";

import { use } from "react";

export const ShowCount: React.FC<{
  count: Promise<number>;
}> = ({ count }) => {
  const value: number = use(count);
  return <div>{value}</div>;
};
