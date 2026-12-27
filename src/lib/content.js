// Reads everything the designer edits in /content.
const byName = (a, b) => a.localeCompare(b, 'en', { numeric: true });

const texts = import.meta.glob('/content/{about,services,contacts}.md', { eager: true });
const infos = import.meta.glob('/content/works/*/info.md', { eager: true });
const images = import.meta.glob('/content/works/*/*.{jpg,jpeg,png,JPG,JPEG,PNG}', { eager: true, import: 'default' });
const photos = import.meta.glob('/content/photo.{jpg,jpeg,png,JPG,JPEG,PNG}', { eager: true, import: 'default' });
const resumes = import.meta.glob('/content/resume.pdf', { eager: true, query: '?url&no-inline', import: 'default' });

export const text = (name) => texts[`/content/${name}.md`]?.Content;
export const photo = Object.values(photos)[0];
export const resume = Object.values(resumes)[0];

// A folder becomes a work once it has at least one image; info.md may come later.
const folders = {};
for (const path of Object.keys(images).sort(byName)) {
  const slug = path.split('/')[3];
  (folders[slug] ??= []).push(images[path]);
}

export const works = Object.keys(folders).sort(byName).map((slug) => {
  const info = infos[`/content/works/${slug}/info.md`];
  return {
    slug,
    images: folders[slug],
    title: info?.getHeadings().find((h) => h.depth === 1)?.text ?? slug,
    Content: info?.Content,
  };
});
