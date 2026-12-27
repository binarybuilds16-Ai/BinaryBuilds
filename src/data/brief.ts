import {
  Globe,
  Smartphone,
  Layers,
  Sparkles,
  Gamepad2,
  Compass,
} from "lucide-react";
export const whatsappNumber: string = "";
export function whatsappLink(message: string, number = whatsappNumber) {
  const target = /^[1-9]\d{7,14}$/.test(number) ? number : "";
  return {
    direct: !!target,
    url: "https://wa.me/" + target + "?text=" + encodeURIComponent(message),
  };
}
export const services = [
  {
    title: "Website",
    icon: Globe,
    example: "Let customers browse our services and book a consultation.",
    features: [
      "Bookings",
      "Online store",
      "Content editing",
      "Search visibility",
    ],
  },
  {
    title: "Mobile app",
    icon: Smartphone,
    example: "Let customers track orders and receive delivery reminders.",
    features: ["iOS", "Android", "Push notifications", "Offline access"],
  },
  {
    title: "Web + app",
    icon: Layers,
    example:
      "Let members book classes on the website and check in with the app.",
    features: [
      "Shared accounts",
      "Bookings",
      "Notifications",
      "Admin dashboard",
    ],
  },
  {
    title: "AI & software",
    icon: Sparkles,
    example: "Help our team find answers in internal documents.",
    features: ["AI assistant", "Automation", "Integrations", "Reporting"],
  },
  {
    title: "Game",
    icon: Gamepad2,
    example: "Build a mobile puzzle game with short levels for casual players.",
    features: ["2D", "3D", "Multiplayer", "Leaderboards"],
  },
  {
    title: "Help me decide",
    icon: Compass,
    example:
      "We take orders over the phone and need a simpler way to manage them.",
    features: ["Product advice", "Prototype", "Design", "Technical review"],
  },
];
export const timelines = ["This month", "1–3 months", "3–6 months", "Flexible"];
