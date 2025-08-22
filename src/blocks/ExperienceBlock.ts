import { ExperienceModel } from "../models/ResumeModel";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock {
  children: (ProjectBlock | HighlightDecorator)[] = [];

  constructor(private model: ExperienceModel) {
    this.children = model.projects.map((p) => {
      const proj = new ProjectBlock(p);
      return p.isRecent ? new HighlightDecorator(proj) : proj;
    });
  }

  render(): HTMLElement {
    const section = document.createElement("section");
    section.innerHTML = `
            <h2>Professional Experience</h2>
            <h3>${this.model.position} at ${this.model.company}</h3>
            <p>${this.model.location} | ${this.model.period}</p>
            <p>${this.model.description}</p>
        `;
    this.children.forEach((child) => section.appendChild(child.render()));
    return section;
  }
}
