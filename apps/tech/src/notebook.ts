import { getCollection } from "astro:content";
export const topics = {
  python: ["Python", "Environments, data and desktop apps"],
  django: ["Django", "Models, forms and views"],
  javascript: ["JavaScript", "Arrays, the DOM and events"],
  frontend: ["Frontend frameworks", "Vue, React and Solid"],
  "html-css": ["HTML & CSS", "Markup and layouts"],
  linux: ["Linux", "Terminal and boot settings"],
  git: ["Git & GitHub", "Version control and publishing"],
  astro: ["Astro", "Deployment and syntax highlighting"],
  markdown: ["Markdown", "Formatting and lists"],
};
export function topicOf(id: string) {
  const key = id.split("/")[0] as keyof typeof topics;
  return { key, label: topics[key][0] };
}
export async function notes() {
  return (await getCollection("articles")).sort(
    (a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id),
  );
}
