# neo-design-patterns-final

## Resume Builder – Design Patterns Project

This project demonstrates a Resume Builder implemented with TypeScript + Vite, using object-oriented design patterns.

The resume data comes from resume.json and is dynamically rendered into blocks:

- Header
- Summary
- Work Experience
- Education
- Skills

## 🚀 Getting Started

1. Install dependencies

```bash
npm init -y
npm install
```

2. Run development server

```bash
npm run dev
```

Open http://localhost:3000 to preview.

3. Build for production

```bash
npm run build
```

## 🛠️ Technologies

- TypeScript

- Vite

- HTML / CSS

- Object-Oriented Design Patterns

## 🎯 Design Patterns Used

This project demonstrates at least 5 classic patterns:

Factory Method – BlockFactory creates different resume blocks (HeaderBlock, SummaryBlock, ExperienceBlock, etc.).

Composite – Experience contains multiple projects; each project is rendered as a child block.

Decorator – HighlightDecorator wraps recent projects and highlights them.

Strategy – Different rendering strategies can be applied (e.g., list rendering for Skills, paragraph rendering for Summary).

Template Method – AbstractImporter defines validation + mapping + rendering workflow; ResumeImporter implements specifics.

## 📂 Project Structure

```bash
src/
 ├── blocks/         # Resume block classes
 │    ├── HeaderBlock.ts
 │    ├── SummaryBlock.ts
 │    ├── ExperienceBlock.ts
 │    ├── EducationBlock.ts
 │    ├── SkillsBlock.ts
 │    └── ProjectBlock.ts
 ├── decorators/     # HighlightDecorator
 ├── importers/      # AbstractImporter, ResumeImporter
 ├── models/         # ResumeModel and sub-models
 ├── resume.json     # Resume data
 └── main.ts         # App entry point
```

## 🧩 How to Extend

- Add new sections

- Create a new Block (e.g., CertificatesBlock.ts).

- Add it in BlockFactory.

- Add corresponding data in resume.json.

- Change rendering style

- Modify render() in the block classes.

- Highlight more elements

- Wrap any block with HighlightDecorator.

## 👩‍💻 Author

Iryna Sabinina
📧 pysarenkoiryna@gmail.com
📞 (+48)576-741276
