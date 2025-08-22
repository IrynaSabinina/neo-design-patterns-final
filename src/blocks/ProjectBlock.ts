import { ProjectModel } from "../models/ResumeModel";

export class ProjectBlock {
  constructor(public model: ProjectModel) {}

  render(): HTMLElement {
    const div = document.createElement("div");
    div.innerHTML = `<p>${this.model.name}: ${this.model.description}</p>`;
    return div;
  }
}
