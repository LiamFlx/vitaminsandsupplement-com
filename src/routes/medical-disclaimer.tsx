import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/medical-disclaimer")({
  component: MedicalDisclaimerPage,
});

function MedicalDisclaimerPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Health & Safety Notice"
        title="Medical Disclaimer"
        maxWidth="max-w-3xl"
        children={<p className="text-sm text-neutral-500">Last reviewed: {SITE_CONFIG.lastReviewed}</p>}
      />
      <article className="py-12 sm:py-16">
        <div className="editorial-container max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">

          <p>
            The content on {SITE_CONFIG.name}—including all guides, comparison tables, interactive
            label walkthroughs, and decision helper outputs—is provided strictly for{" "}
            <strong>general educational and informational purposes</strong>.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">
            Not medical advice or diagnosis
          </h2>
          <p>
            Nothing on this site constitutes medical advice, diagnosis, or treatment, nor does it
            create a clinician-patient relationship. Always consult a qualified physician,
            pharmacist, or registered dietitian before starting, stopping, or changing any dietary
            supplement—especially if you are pregnant, nursing, managing a medical condition, or
            taking prescription medications.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">
            Lab testing & medication interactions
          </h2>
          <p>
            Individual nutrient needs vary widely. Certain supplements can interact with
            medications (for example, Vitamin K with warfarin/anticoagulants) or interfere with
            clinical blood assays (such as high-dose biotin). Blood work and professional guidance
            are the safest way to tailor dosing.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">FDA notice</h2>
          <p>
            Statements regarding dietary supplements have not been evaluated by the U.S. Food and
            Drug Administration (FDA). Dietary supplements are not intended to diagnose, treat,
            cure, or prevent any disease.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
