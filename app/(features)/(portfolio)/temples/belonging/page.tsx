import type { Metadata } from "next";
import { createMetadata } from "@/app/seo";
import PageUnderDevelopment from "@/components/common/comming-soon";
import { FinalBelongingPassage } from "@/features/public/temples/belonging/FinalBelongingPassage";

export const metadata: Metadata = createMetadata({
  title: "Temple of Belonging",
  description: "Explore the Blissfully Healing Temple of Belonging.",
  path: "/temples/belonging",
});

export default function BelongingPage() {
  return (
    <div>
      <PageUnderDevelopment title="Belonging Page" />;
      <FinalBelongingPassage />
    </div>
  );
}
