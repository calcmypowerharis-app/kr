import { Metadata } from "next";
import { EmbedGeneratorSizeCalculator } from "@/components/embed/EmbedGeneratorSizeCalculator";

export const metadata: Metadata = {
  title: "Embeddable Generator Size Calculator",
  description:
    "Compact embeddable generator sizing widget by CalcMyPower for estimating running watts, startup surge, and recommended generator capacity.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function EmbedGeneratorSizePage() {
  return <EmbedGeneratorSizeCalculator />;
}
