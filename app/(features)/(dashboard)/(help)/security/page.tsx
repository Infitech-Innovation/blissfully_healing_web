import type { Metadata } from "next";
import { createMetadata } from "@/app/seo";
import PageUnderDevelopment from '@/components/common/comming-soon';

export const metadata: Metadata = createMetadata({
 title: "Security",
 description: "Private House of Vinya account security information.",
 path: "/security",
 noIndex: true,
});

export default function SecurityPage() {
 return <PageUnderDevelopment title="Security Page" />;
}
