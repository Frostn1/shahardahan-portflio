interface PanelInterface {
  id: string;
  name: string;
}

export const panels: PanelInterface[] = [
  { name: "home", id: "home" },
  { name: "about", id: "about" },
  { name: "offer", id: "offer" },
  { name: "how", id: "how" },
  { name: "testimonials", id: "testimonials" },
  { name: "common-questions", id: "common-questions" },
  { name: "contact", id: "contact" },
];
