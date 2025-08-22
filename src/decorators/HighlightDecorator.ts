import { ProjectBlock } from "../blocks/ProjectBlock";

export class HighlightDecorator {
  constructor(private project: ProjectBlock) {}

  render() {
    const el = this.project.render();
    el.classList.add("highlight");
    return el;
  }
}
