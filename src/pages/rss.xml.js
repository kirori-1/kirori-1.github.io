import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = await getCollection("blog", ({ id, data }) =>
    !data.draft && !["using-mdx", "markdown-style-guide"].includes(id)
  );
  return rss({
    title: "Kirori — Wang Jiaqi",
    description: "Kirori 的随笔、剧本、音响与开发笔记。",
    site: context.site,
    items: posts.sort((a, b) => b.data.pubDate - a.data.pubDate).map(({ id, data }) => ({
      title: data.title, description: data.description, pubDate: data.pubDate, link: `/blog/${id}/`,
    })),
  });
}
