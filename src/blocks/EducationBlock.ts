import { EducationModel } from "../models/ResumeModel";

export class EducationBlock {
  constructor(private model: EducationModel[]) {}

  render(): HTMLElement {
    const section = document.createElement("section");
    section.innerHTML = `<h2>Education / Certification</h2>`;
    this.model.forEach((edu) => {
      const p = document.createElement("p");
      p.textContent = `${edu.degree}: ${edu.specialization}, ${edu.institution}`;
      section.appendChild(p);
    });
    return section;
  }
}
