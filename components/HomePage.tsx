"use client";

import { Amenities } from "@/components/Amenities";
import { HeroSection } from "@/components/HeroSection";
import { ContentCard } from "@/components/ContentCard";
import { Gallery } from "@/components/Gallery";
import { HouseRules } from "@/components/HouseRules";
import { useI18n } from "@/components/I18nProvider";
import { PricingTable } from "@/components/PricingTable";
import { PropertyMap } from "@/components/PropertyMap";
import { Surroundings } from "@/components/Surroundings";

type HomePageProps = {
  galleryImages: string[];
};

function buildInquiryMailto(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function HomePage({ galleryImages }: HomePageProps) {
  const { messages } = useI18n();
  const { ui, property } = messages;
  const {
    name,
    brandName,
    locationLine,
    address,
    tagline,
    description,
    hostDescription,
    locationDescription,
    contact,
    priceRanges,
  } = property;

  const inquiryMailto = buildInquiryMailto(contact.email, ui.mailtoSubject, ui.mailtoBody);
  const phoneHref = `tel:${contact.phone.replace(/\s/g, "")}`;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 py-12 md:px-10 md:py-16">
      <HeroSection
        brandName={brandName}
        locationLine={locationLine}
        tagline={tagline}
        highlights={ui.heroHighlights}
        inquiryMailto={inquiryMailto}
        phoneHref={phoneHref}
      />

      <section className="space-y-6">
        <ContentCard title={ui.about}>
          <p>{description}</p>
        </ContentCard>
        <ContentCard title={ui.host} variant="accent" heading="h3">
          <p>{hostDescription}</p>
        </ContentCard>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-semibold text-slate-900">{ui.gallery}</h2>
        <Gallery images={galleryImages} propertyName={name} />
      </section>

      <section id="cjenik">
        <ContentCard title={ui.pricing}>
          <PricingTable ranges={priceRanges} inquiryMailto={inquiryMailto} />
        </ContentCard>
      </section>

      <ContentCard title={ui.amenitiesPropertyTitle}>
        <Amenities />
      </ContentCard>

      <ContentCard title={ui.location}>
        <p className="font-medium text-slate-900">{address}</p>
        <p className="mt-4">{locationDescription}</p>
        {contact.coordinates ? (
          <PropertyMap
            lat={contact.coordinates.lat}
            lng={contact.coordinates.lng}
            title={address}
            mapsUrl={contact.mapsUrl}
          />
        ) : null}
      </ContentCard>

      <ContentCard title={ui.surroundingsTitle}>
        <Surroundings mapsUrl={contact.mapsUrl} />
      </ContentCard>

      <ContentCard title={ui.houseRulesTitle}>
        <HouseRules />
      </ContentCard>

      <section id="kontakt" className="rounded-3xl bg-slate-900 p-8 text-slate-100 md:p-12">
        <h2 className="text-2xl font-semibold">{ui.contactTitle}</h2>
        <p className="mt-4 max-w-3xl text-slate-300">{ui.contactText}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a className="rounded-2xl bg-slate-800 p-4 transition hover:bg-slate-700" href={phoneHref}>
            <p className="text-sm text-slate-400">{ui.phone}</p>
            <p className="mt-1 font-semibold">{contact.phone}</p>
          </a>
          <a className="rounded-2xl bg-slate-800 p-4 transition hover:bg-slate-700" href={inquiryMailto}>
            <p className="text-sm text-slate-400">{ui.email}</p>
            <p className="mt-1 font-semibold">{contact.email}</p>
          </a>
        </div>
        <a
          className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
          href={inquiryMailto}
        >
          {ui.sendInquiry}
        </a>
      </section>
    </main>
  );
}
