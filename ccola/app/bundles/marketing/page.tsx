import type { Metadata } from "next";
import { OfferProcess } from "@/components/OfferProcess";
import { MARKETING_PROCESS } from "@/lib/bundles";

/** Unlisted, like /bundles: shown on the call. */
export const metadata: Metadata = {
  title: "Marketing: From Camera to Customers",
  robots: { index: false, follow: false },
  alternates: { canonical: "/bundles/marketing" },
};

export default function MarketingProcessPage() {
  return (
    <OfferProcess
      eyebrow="Marketing · Starter & Growth"
      title="From camera to customers"
      lead="Five steps from our first call to your ads bringing people in."
      steps={MARKETING_PROCESS}
    />
  );
}
