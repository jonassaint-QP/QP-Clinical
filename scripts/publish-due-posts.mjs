// Used by .github/workflows/publish-dated-posts.yml each morning.
//
// Finds blog posts whose date has arrived (Eastern time) that are not yet in
// .github/published-posts.txt, adds them to that list, and refreshes the sitemap.
// The workflow then commits the change, and the push makes Netlify rebuild the
// site so the posts show. If nothing is due, it changes nothing.
//
// Keeping its own list (rather than reading the sitemap) means a post still goes
// live if the sitemap already names it, or if a morning run was missed.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const postsDirectory = join(root, 'content/blog');
const listPath = join(root, '.github/published-posts.txt');
const today = process.env.BLOG_TODAY
  || new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

const field = (frontMatter, name) =>
  frontMatter.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '');

const due = readdirSync(postsDirectory)
  .filter((fileName) => fileName.endsWith('.md'))
  .map((fileName) => {
    const frontMatter = readFileSync(join(postsDirectory, fileName), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    return { slug: fileName.replace(/\.md$/, ''), date: field(frontMatter, 'date'), draft: field(frontMatter, 'draft') === 'true' };
  })
  .filter((post) => !post.draft && post.date && post.date <= today);

const listed = new Set(existsSync(listPath) ? readFileSync(listPath, 'utf8').split('\n').map((line) => line.trim()).filter(Boolean) : []);
const newlyDue = due.filter((post) => !listed.has(post.slug)).map((post) => post.slug).sort();

if (newlyDue.length === 0) {
  console.log(`Nothing new is due on ${today}.`);
} else {
  const all = [...listed, ...newlyDue].sort();
  writeFileSync(listPath, `${all.join('\n')}\n`);
  execFileSync(process.execPath, [join(root, 'scripts/sync-blog-sitemap.mjs')], { stdio: 'inherit', env: { ...process.env, BLOG_TODAY: today } });
  console.log(`Due on ${today}: ${newlyDue.join(', ')}`);
}
