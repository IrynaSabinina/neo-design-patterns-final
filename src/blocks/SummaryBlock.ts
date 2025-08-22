import { SummaryModel } from "../models/ResumeModel";

export class SummaryBlock {
  constructor(private model: SummaryModel) {}

  render(): HTMLElement {
    const section = document.createElement("section");
    section.innerHTML = `
            <h2>${this.model.title}</h2>
            <p>${this.model.description}</p>
            <p>${this.model.careerSummary}</p>
        `;
    return section;
  }
}
