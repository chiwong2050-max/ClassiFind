// @ts-nocheck
"use client";
import { useParams as __useParams } from "next/navigation";

import { useBusinessHomepage } from "@/hooks/useBusinessHomepage";
import { useShareModal } from "@/hooks/useShareModal";
import { Header } from "@/components/BusinessHomepage/Header";
import { HeroSection } from "@/components/BusinessHomepage/HeroSection";
import { ClaimBanner } from "@/components/BusinessHomepage/ClaimBanner";
import { ServiceAreaSection } from "@/components/BusinessHomepage/ServiceAreaSection";
import { AboutSection } from "@/components/BusinessHomepage/AboutSection";
import { StorySection } from "@/components/BusinessHomepage/StorySection";
import { ServicesSection } from "@/components/BusinessHomepage/ServicesSection";
import { PortfolioSection } from "@/components/BusinessHomepage/PortfolioSection";
import { GallerySection } from "@/components/BusinessHomepage/GallerySection";
import { VideoSection } from "@/components/BusinessHomepage/VideoSection";
import { TestimonialsSection } from "@/components/BusinessHomepage/TestimonialsSection";
import { TeamSection } from "@/components/BusinessHomepage/TeamSection";
import { AwardsSection } from "@/components/BusinessHomepage/AwardsSection";
import { FAQSection } from "@/components/BusinessHomepage/FAQSection";
import { ContactSection } from "@/components/BusinessHomepage/ContactSection";
import { SocialLinksSection } from "@/components/BusinessHomepage/SocialLinksSection";
import { MapSection } from "@/components/BusinessHomepage/MapSection";
import { CTASection } from "@/components/BusinessHomepage/CTASection";
import { Footer } from "@/components/BusinessHomepage/Footer";
import { ShareModal } from "@/components/BusinessHomepage/ShareModal";
import { StructuredData } from "@/components/BusinessHomepage/StructuredData";
import { LoadingState } from "@/components/BusinessHomepage/LoadingState";
import { ErrorState } from "@/components/BusinessHomepage/ErrorState";
import CityLanding from "./CityLanding";
import { CITIES } from "@/lib/seo-pages";

export default function BusinessHomepage({ params: __paramsPromise }) {
  const params = __useParams() as any;

  // Known city slug -> render the real city landing page, never a business page.
  if (CITIES[params.slug]) {
    return <CityLanding slug={params.slug} />;
  }

  return <BusinessHomepageInner slug={params.slug} />;
}

function BusinessHomepageInner({ slug }) {
  const params = { slug };
  const { business, loading, error } = useBusinessHomepage(slug);
  const { showShareModal, setShowShareModal, handleShare } = useShareModal();

  if (loading) {
    return <LoadingState />;
  }

  if (error || !business) {
    return <ErrorState error={error} />;
  }

  const services = business.services || [];
  const photos = business.service_photos || [];
  const serviceRegions = business.service_regions || [];
  const displayServiceType =
    business.custom_service_type || business.service_type;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onShareClick={() => setShowShareModal(true)} />

      <HeroSection
        business={business}
        displayServiceType={displayServiceType}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <ClaimBanner business={business} />

        <ServiceAreaSection
          business={business}
          serviceRegions={serviceRegions}
        />

        <AboutSection bio={business.bio} />

        <StorySection
          story={business.story}
          missionStatement={business.mission_statement}
          yearsExperience={business.years_experience}
        />

        <ServicesSection services={services} />

        <PortfolioSection
          portfolioItems={business.portfolio_items}
          galleryImages={business.gallery_images}
        />

        <GallerySection photos={photos} />

        <VideoSection
          videoLinks={business.video_links}
          additionalLinks={business.additional_links}
        />

        <TestimonialsSection testimonials={business.testimonials} />

        <TeamSection teamMembers={business.team_members} />

        <AwardsSection
          certifications={business.certifications}
          awards={business.awards}
        />

        <FAQSection faqs={business.faqs} />

        <ContactSection business={business} />

        <SocialLinksSection business={business} />

        <MapSection business={business} />

        <CTASection />
      </main>

      <StructuredData
        business={business}
        displayServiceType={displayServiceType}
        services={services}
        serviceRegions={serviceRegions}
        slug={params.slug}
      />

      <Footer business={business} />

      <ShareModal
        show={showShareModal}
        onClose={() => setShowShareModal(false)}
        onShare={(platform) => handleShare(platform, business)}
      />
    </div>
  );
}
