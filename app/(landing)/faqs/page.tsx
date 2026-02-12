import FAQsClient from "./FAQsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "FAQs - SmartTechHire",
  description:
    "Frequently asked questions for candidates and recruiters on SmartTechHire platform",
};

export default function FAQsPage() {
  return <FAQsClient />;
}
