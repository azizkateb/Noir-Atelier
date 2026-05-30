import hollowObjectsCampaign from "../assets/works/Hollow Objects Campaign.jpg";
import maisonArcLaunch from "../assets/works/MaisonArcLunch.png";
import northlineReintroduction from "../assets/works/Northline Reintroduction.jpg";

export const works = [
  {
    title: "Maison Arc Launch Platform",
    category: "Brand Platform",
    summary:
      "A monochrome launch site pairing cinematic pacing with a cleaner conversion path for a luxury label.",
    image: maisonArcLaunch,
  },
  {
    title: "Hollow Objects Campaign",
    category: "Creative Direction",
    summary:
      "An editorial-first campaign system built to scale from homepage takeovers to modular product storytelling.",
    image: hollowObjectsCampaign,
  },
  {
    title: "Northline Reintroduction",
    category: "Digital Flagship",
    summary:
      "A calmer, sharper web experience for a mature studio ready to reposition around premium expertise.",
    image: northlineReintroduction,
  },
] as const;
