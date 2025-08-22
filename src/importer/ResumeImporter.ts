import { AbstractImporter } from "./AbstractImporter";
import { BlockFactory } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter {
  validate() {
    const required = ["header", "summary", "experience", "education", "skills"];
    for (const key of required) {
      if (!this.data[key]) throw new Error(`Missing required block: ${key}`);
    }
  }

  map() {
    this.model = this.data;
  }

  render(containerSelector: string) {
    if (!this.model) return;
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const factory = new BlockFactory();
    Object.keys(this.model).forEach((key) => {
      const block = factory.createBlock(key, this.model![key]);
      container.appendChild(block.render());
    });
  }
}
