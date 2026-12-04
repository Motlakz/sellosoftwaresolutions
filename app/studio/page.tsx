import type { Metadata, Viewport } from "next";
import Portfolio from "@/components/site/Portfolio";

export const metadata: Metadata = {
  title: "Sello Software Solutions — small software, made with care",
  description:
    "We make web and mobile apps that each do one thing well. Fourteen are live, and two games are on the way. Est. October 2024.",
};

export const viewport: Viewport = {
  themeColor: "#f5f7fb",
};

export default function Studio() {
  return <Portfolio initialMode="studio" />;
}
