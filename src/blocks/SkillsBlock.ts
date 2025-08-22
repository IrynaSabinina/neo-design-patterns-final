export class SkillsBlock {
  constructor(private model: string[]) {}

  render(): HTMLElement {
    const section = document.createElement("section");
    section.innerHTML = `<h2>Core Competencies</h2>`;
    const ul = document.createElement("ul");
    this.model.forEach((skill) => {
      const li = document.createElement("li");
      li.textContent = skill;
      ul.appendChild(li);
    });
    section.appendChild(ul);
    return section;
  }
}
