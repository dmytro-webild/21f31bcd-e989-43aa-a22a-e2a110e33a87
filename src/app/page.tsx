"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, CheckCircle, Facebook, Instagram, ThumbsUp, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="grid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LocalServicePro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Fast & Reliable Local Service in Your City"
      description="Licensed, insured, and ready to help. Get professional service today with transparent pricing and fast response times."
      tag="Trusted by 1000+ Locals"
      buttons={[
        {
          text: "Call Now: (555) 123-4567",
          href: "tel:5551234567",
        },
        {
          text: "Get Free Quote",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-female-courier-green-uniform-green-cape-holding-notepad-smiling-light-space_140725-29090.jpg",
          imageAlt: "Technician working",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/courier-doing-jobs-logistics_23-2149229209.jpg",
          imageAlt: "Service van",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-work-having-lunch_23-2148894055.jpg",
          imageAlt: "Happy client",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-construction-worker-wearing-safety-helmet_176474-86044.jpg",
          imageAlt: "Technician detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-man-receiving-package-from-courier-signing-paperwork-front-his-house_637285-1270.jpg",
          imageAlt: "Van detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-showing-muscles-holding-house-model-t-shirt-jacket-cap-looking-lucky-front-view_176474-58222.jpg",
          imageAlt: "Client detail",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Why Trust Us?"
      metrics={[
        {
          icon: Award,
          label: "Years Experience",
          value: "15+",
        },
        {
          icon: CheckCircle,
          label: "Jobs Completed",
          value: "5000+",
        },
        {
          icon: ThumbsUp,
          label: "Happy Clients",
          value: "4800+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "Essential",
          title: "Routine Maintenance",
          subtitle: "Keep it running",
          description: "Scheduled upkeep for all your residential needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-steel-hammer-with-other-construction-elements-tools_23-2150576452.jpg",
        },
        {
          tag: "Emergency",
          title: "24/7 Repairs",
          subtitle: "We are fast",
          description: "Immediate dispatch when you need us most.",
          imageSrc: "http://img.b2bpic.net/free-photo/angry-bearded-builder-man-construction-uniform-safety-helmet-swinging-wrench-looking-camera-shouting-with-agressive-expression-standing-green-background_141793-110887.jpg",
        },
        {
          tag: "Pricing",
          title: "Upfront Estimates",
          subtitle: "No surprises",
          description: "Fair and clear pricing before work starts.",
          imageSrc: "http://img.b2bpic.net/free-photo/looking-through-papers_1098-12963.jpg",
        },
      ]}
      title="Our Services"
      description="Professional solutions for your home or business, delivered with local expertise."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Homeowner",
          testimonial: "Fast, professional, and fair pricing. They fixed my issue the same day!",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-smiling-holding-her-chin_23-2149374984.jpg",
        },
        {
          id: "2",
          name: "James Cook",
          role: "Owner",
          testimonial: "Excellent service. Very knowledgeable and respectful of my home.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-leaning-desk_74855-15151.jpg",
        },
        {
          id: "3",
          name: "Emily Reed",
          role: "Resident",
          testimonial: "Highly recommended for anyone needing urgent local service.",
          imageSrc: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
        },
        {
          id: "4",
          name: "Mark Jones",
          role: "Client",
          testimonial: "Professional from start to finish. Will definitely call again.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081913.jpg",
        },
        {
          id: "5",
          name: "Lisa White",
          role: "Homeowner",
          testimonial: "Reliable and honest. Exactly what we were looking for.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-smiling-camera_23-2148238839.jpg",
        },
      ]}
      title="What Our Neighbors Say"
      description="Trusted by hundreds of homeowners in the city."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Standard",
          name: "Basic Inspection",
          price: "$99",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/young-loader-showing-something-clipboard-uniform-front-view_176474-21430.jpg",
        },
        {
          id: "p2",
          brand: "Standard",
          name: "Tune Up",
          price: "$149",
          rating: 5,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/tools-woodworks-with-copy-space_53876-31646.jpg",
        },
        {
          id: "p3",
          brand: "Standard",
          name: "Full Service",
          price: "$299",
          rating: 5,
          reviewCount: "88",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-female-engineer-hand-controling-robot-arm-welding-machine-industrial-40-modern-factory-backgroundsmart-female-engineer-inspect-quality-control-factory_609648-856.jpg",
        },
        {
          id: "p4",
          brand: "Pro",
          name: "Emergency Fix",
          price: "$399",
          rating: 5,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/young-loader-holding-blackboard-smiling-uniform-front-view_176474-21339.jpg",
        },
        {
          id: "p5",
          brand: "Pro",
          name: "Same Day Support",
          price: "$499",
          rating: 5,
          reviewCount: "32",
          imageSrc: "http://img.b2bpic.net/free-photo/medical-equipments-with-first-aid-kit-blank-digital-tablet-blue-background_23-2147874875.jpg",
        },
        {
          id: "p6",
          brand: "Pro",
          name: "Complete Care",
          price: "$699",
          rating: 5,
          reviewCount: "21",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-suit-jeans-pointing-away-holding-present-boxes_176474-10759.jpg",
        },
      ]}
      title="Service Packages"
      description="Streamlined service options to meet your needs."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          title: "Starter",
          price: "$199",
          period: "/yr",
          features: [
            "1 Annual Check",
            "10% Off Repairs",
          ],
          button: {
            text: "Select Plan",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-with-notebook-tools_23-2148510796.jpg",
        },
        {
          id: "pro",
          title: "Premium",
          price: "$399",
          period: "/yr",
          features: [
            "2 Annual Checks",
            "Priority Service",
            "20% Off Repairs",
          ],
          button: {
            text: "Select Plan",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/from-people-near-drafts-laptop_23-2147785637.jpg",
        },
        {
          id: "expert",
          title: "Master",
          price: "$599",
          period: "/yr",
          features: [
            "Unlimited Checks",
            "VIP 24/7 Support",
            "30% Off Repairs",
          ],
          button: {
            text: "Select Plan",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/pricing-table-pack_23-2147726971.jpg",
        },
      ]}
      title="Transparent Membership"
      description="Join our loyalty program for annual maintenance savings."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Are you licensed?",
          content: "Yes, we are fully licensed and insured for all services.",
        },
        {
          id: "f2",
          title: "Do you offer emergency help?",
          content: "We offer 24/7 emergency dispatch services.",
        },
        {
          id: "f3",
          title: "How quickly can you arrive?",
          content: "Most local calls are dispatched within 2-4 hours.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our local services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Ready to fix it?"
      title="Call Now for Same-Day Service"
      description="Don't wait for your issue to grow. Speak with our local team immediately."
      buttons={[
        {
          text: "Call Now: (555) 123-4567",
          href: "tel:5551234567",
        },
        {
          text: "Book Online",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="LocalServicePro"
      copyrightText="© 2025 | LocalServicePro All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
