const content = document.querySelector("#markdown-content");
const path = document.body.dataset.markdown;

async function loadMarkdown() {
  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error("Não foi possível carregar o documento.");
    }

    const markdown = await response.text();

    const html = marked.parse(markdown);

    content.innerHTML = DOMPurify.sanitize(html);

    document.title =
      `${content.querySelector("h1")?.textContent} — Astric`;
  } catch (error) {
    content.innerHTML = "<p>Não foi possível carregar este documento.</p>";
    console.error(error);
  }
}

loadMarkdown();