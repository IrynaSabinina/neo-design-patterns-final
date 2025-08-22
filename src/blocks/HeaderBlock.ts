import { HeaderModel } from "../models/ResumeModel";

export class HeaderBlock {
  constructor(private model: HeaderModel) {}

  render(): HTMLElement {
    const section = document.createElement("section");
    section.innerHTML = `
            <h1>${this.model.name}</h1>
            <p>Email: ${this.model.email} | Phone: ${this.model.phone}</p>
            <p>LinkedIn: <a href="${this.model.linkedin}" target="_blank">${this.model.linkedin}</a></p>
        `;
    return section;
  }
}
