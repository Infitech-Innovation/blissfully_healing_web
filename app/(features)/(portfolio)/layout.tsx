import type { Metadata } from "next";
import { createMetadata } from "@/app/seo";
import PortfolioShell from "./PortfolioShell";

export const metadata: Metadata = createMetadata({
  title: "House of Vinya Wellness Sanctuary",
  description:
    "Explore House of Vinya courses, retreats, support groups, videos, and digital guides for emotional and spiritual care.",
  path: "/homepage",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortfolioShell>{children}</PortfolioShell>;
}
