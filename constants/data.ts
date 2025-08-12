import { Ionicons } from "@expo/vector-icons";

type TopNavIconsT = {
  id: number;
  name: keyof typeof Ionicons.glyphMap;
  label: string;
};

export const TopNavIcons: TopNavIconsT[] = [
  {
    id: 1,
    name: "sparkles-outline",
    label: "AI Tools",
  },
  {
    id: 2,
    name: "cut-outline",
    label: "AI Tools",
  },
  {
    id: 3,
    name: "grid-outline",
    label: "AI Tools",
  },
  {
    id: 4,
    name: "happy-outline",
    label: "AI Tools",
  },
  {
    id: 5,
    name: "color-palette-outline",
    label: "AI Tools",
  },
];
