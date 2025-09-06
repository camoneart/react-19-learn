"use server";

export async function increment(previousCount: number) {
  await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "GET",
  });
  return previousCount + 1;
}
