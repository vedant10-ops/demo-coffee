export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
};

export const posts: Post[] = [
  {
    slug: "reading-a-roast-curve",
    title: "How to Read a Roast Curve Like a Roaster Does",
    excerpt:
      "Every batch we roast gets its own temperature chart. Here's what the line actually tells you about what's in your cup.",
    date: "June 10, 2026",
    readTime: "6 min read",
    category: "Roasting Notes",
  },
  {
    slug: "washed-vs-natural-process",
    title: "Washed vs. Natural: What Processing Actually Changes",
    excerpt:
      "The same cherry, picked from the same tree, tastes completely different depending on how it's processed before it ever reaches us.",
    date: "May 22, 2026",
    readTime: "7 min read",
    category: "Origin Education",
  },
  {
    slug: "why-roast-dates-matter",
    title: "Why We Print the Roast Date, Not an Expiry Date",
    excerpt:
      "Coffee doesn't go bad the way milk does. It goes flat. Here's the actual timeline of how a bag changes after roasting.",
    date: "May 3, 2026",
    readTime: "4 min read",
    category: "Freshness",
  },
  {
    slug: "visiting-the-guji-farm",
    title: "Notes from Our Trip to the Guji Highlands",
    excerpt:
      "We spent four days at 2,100 meters tasting cherries straight off the tree. Here's what changed about how we buy.",
    date: "April 14, 2026",
    readTime: "8 min read",
    category: "Farm Visits",
  },
];
