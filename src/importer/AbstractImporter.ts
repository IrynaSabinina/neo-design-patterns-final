import { ResumeModel } from "../models/ResumeModel";

export abstract class AbstractImporter {
  protected data: any;
  protected model: ResumeModel | null = null;

  load(data: any) {
    this.data = data;
    this.validate();
    this.map();
  }

  abstract validate(): void;
  abstract map(): void;
  abstract render(containerSelector: string): void;
}
