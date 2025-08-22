import { HeaderBlock } from "./HeaderBlock";
import { SummaryBlock } from "./SummaryBlock";
import { ExperienceBlock } from "./ExperienceBlock";
import { EducationBlock } from "./EducationBlock";
import { SkillsBlock } from "./SkillsBlock";

export class BlockFactory {
  createBlock(type: string, model: any) {
    switch (type) {
      case "header":
        return new HeaderBlock(model);
      case "summary":
        return new SummaryBlock(model);
      case "experience":
        // Map array of experiences into sections
        return {
          render: () => {
            const container = document.createElement("div");
            model.forEach((exp: any) => {
              const block = new ExperienceBlock(exp);
              container.appendChild(block.render());
            });
            return container;
          },
        };
      case "education":
        return new EducationBlock(model); // EducationBlock now handles array
      case "skills":
        return new SkillsBlock(model);
      default:
        throw new Error(`Unknown block type: ${type}`);
    }
  }
}
