import posts from "./POSTS.json" with { type: "json" };

const urls: string[] = posts.posts;
console.log(`Boost entry: ${urls.length} quote posts`);
for (const [i, p] of urls.entries()) console.log(`${i + 1}. ${p}`);

