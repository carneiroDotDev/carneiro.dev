import { siteConfig } from "@/config/site";
import { getBlogPosts } from "../blog/utils";
import { baseUrl } from "../sitemap";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const blogPosts = getBlogPosts();

  const items = blogPosts
    .sort((a, b) => {
      if (new Date(a.metaData.publishedAt) > new Date(b.metaData.publishedAt)) {
        return -1;
      }
      return 1;
    })
    .map(
      (post) => `
    <item>
        <title>${escapeXml(String(post.metaData.title ?? ""))}</title>
        <link>${escapeXml(`${baseUrl}/blog/${post.metaData.category}/${post.slug}`)}</link>
        <description>${escapeXml(String(post.metaData.summary ?? ""))}</description>
        <pubDate>${new Date(post.metaData.publishedAt).toUTCString()}</pubDate>
    </item>
        `
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
      <rss version="2.0">
          <channel>
              <title>${escapeXml(siteConfig.name)}</title>
              <link>${escapeXml(baseUrl)}</link>
              <description>Luiz Carneiro&apos;s blog RSS feed with posts about programming, software development, and technology</description>
              ${items}
          </channel>
      </rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
