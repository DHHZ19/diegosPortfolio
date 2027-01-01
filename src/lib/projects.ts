import { getCollection } from "astro:content";

export async function getProjects() {
  return (await getCollection("projects")).sort(
    (a, b) =>
      a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}
