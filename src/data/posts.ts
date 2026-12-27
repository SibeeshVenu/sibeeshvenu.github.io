// Latest blog posts, read from the RSS feed when the site is built.
export interface Post { title: string; link: string; date: Date }

// An out-of-range entity is dropped, so one bad title can't lose the whole list.
const fromCode = (code: number) => (code <= 0x10ffff ? String.fromCodePoint(code) : '');

const decode = (text: string) =>
  text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, code) => fromCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => fromCode(parseInt(code, 16)))
    .replaceAll('&quot;', '"')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')
    .trim();

export async function latestPosts(count = 4): Promise<Post[]> {
  try {
    const response = await fetch('https://sibeeshpassion.com/feed/', { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const items = (await response.text()).match(/<item>[\s\S]*?<\/item>/g) ?? [];
    return items
      .map((item) => {
        const field = (name: string) => decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '');
        return { title: field('title'), link: field('link'), date: new Date(field('pubDate')) };
      })
      .filter((post) => post.title && post.link.startsWith('https://sibeeshpassion.com/') && !Number.isNaN(post.date.getTime()))
      .slice(0, count);
  } catch (error) {
    // The site still builds; the list is just left out.
    console.warn('Could not read the blog feed:', error);
    return [];
  }
}
