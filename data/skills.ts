import type { SkillInlineItem } from "../components/SkillsInlineReveal";
import brandStrategy from "../assets/brandStrategy.png";
import creative from "../assets/creative.png";
import digitalExperiences from "../assets/digital experiences.png";
import visualSystems from "../assets/visuel system.png";

export const skills: SkillInlineItem[] = [
  {
    first: "Creative",
    second: "Direction",
    media: creative,
    label: "Creative Direction",
    description:
      "We shape the visual language, campaign mood, and creative system behind each brand experience.",
  },
  {
    first: "Brand",
    second: "Strategy",
    media: brandStrategy,
    label: "Brand Strategy",
    description:
      "We define positioning, messaging, and identity systems that make brands easier to understand and harder to ignore.",
  },
  {
    first: "Digital",
    second: "Experiences",
    media: digitalExperiences,
    label: "Digital Experiences",
    description:
      "We design immersive websites, product interfaces, and interactive experiences that turn attention into action.",
  },
  {
    first: "Visual",
    second: "Systems",
    media: visualSystems,
    label: "Visual Systems",
    description:
      "We build scalable visual systems for typography, layout, motion, and content across every touchpoint.",
  },
];
