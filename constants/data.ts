import { Ionicons } from "@expo/vector-icons";

export type TopNavIconsT = {
  id: number;
  name: keyof typeof Ionicons.glyphMap;
  label: string;
};

export type AspectRatioT = {
  id: number;
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  ratio: number | null;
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

export const ASPECT_RATIOS: AspectRatioT[] = [
  { id: 1, name: "Free Crop", icon: "crop-outline", ratio: null },
  { id: 2, name: "1:1", icon: "square-outline", ratio: 1 / 1 },
  { id: 3, name: "4:5", icon: "crop-outline", ratio: 4 / 5 },
  { id: 4, name: "3:4", icon: "crop-outline", ratio: 3 / 4 },
  { id: 5, name: "9:16", icon: "crop-outline", ratio: 9 / 16 },
  { id: 6, name: "16:9", icon: "crop-outline", ratio: 16 / 9 },
  { id: 7, name: "3:2", icon: "crop-outline", ratio: 3 / 2 },
  { id: 8, name: "2:3", icon: "crop-outline", ratio: 2 / 3 },
];
