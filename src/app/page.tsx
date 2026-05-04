"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { CheckCircle, Globe, LineChart, Smartphone, Target, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="large"
        background="none"
        cardStyle="inset"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Work",
          id: "portfolio",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Pride Agace"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Professional expertise, proven results, ready to collaborate"
      description="Discover a track record of successful projects and the strategic approach behind them. Lets discuss how we can work together."
      tag="Elevate your business"
      buttons={[
        {
          text: "Start a conversation",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-studio_1157-17120.jpg?_wi=1",
          imageAlt: "Professional Portrait",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-digital-designer-working-tablet-computer_1303-32097.jpg?_wi=1",
          imageAlt: "Abstract Design",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-portrait-successful-goodlooking-young-professional-headhunter-female-entrepreneur-office-worker-beige-blazer-look-away-cross-hands-chest-confident-manage-own-business_197531-30576.jpg",
          imageAlt: "Professional woman with notebook",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-pretty-woman-sitting-table-trench-coat-working-laptop-co-working-office-wearing-glasses-smiling-happy-positive-workplace_285396-65.jpg",
          imageAlt: "Woman working on laptop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/asian-architect-woman_53876-31462.jpg",
          imageAlt: "Asian architect consultant",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Trusted by 50+ clients globally"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="About Pride Agace"
      description="With over a decade of experience in strategic design and business consulting, I specialize in crafting solutions that drive growth and engagement. My approach is grounded in data-driven insights and human-centric design, ensuring every project serves a clear purpose."
      bulletPoints={[
        {
          title: "Strategic Insight",
          description: "Analyzing market trends to position your brand effectively.",
        },
        {
          title: "Creative Design",
          description: "Delivering visual excellence that resonates with your audience.",
        },
        {
          title: "Results Driven",
          description: "Focused on measurable outcomes that move the needle.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/desk-arrangement-with-tablet-rulers_23-2148766924.jpg"
      imageAlt="Pride Agace Professional Workspace"
    />
  </div>

  <div id="expertise" data-section="expertise">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Brand Strategy",
          description: "Defining your unique value proposition.",
          bentoComponent: "reveal-icon",
          icon: Target,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-young-businesswoman_329181-13396.jpg",
          imageAlt: "Portrait of cheerful young businesswoman",
        },
        {
          title: "UI/UX Design",
          description: "Crafting intuitive digital experiences.",
          bentoComponent: "reveal-icon",
          icon: Smartphone,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-studio_1157-17120.jpg?_wi=2",
          imageAlt: "Portrait of cheerful young businesswoman",
        },
        {
          title: "Business Consulting",
          description: "Optimization and growth strategies.",
          bentoComponent: "reveal-icon",
          icon: LineChart,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-digital-designer-working-tablet-computer_1303-32097.jpg?_wi=2",
          imageAlt: "Portrait of cheerful young businesswoman",
        },
      ]}
      title="Core Capabilities"
      description="Comprehensive services tailored to your strategic needs."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Tech Startup Rebrand",
          price: "Strategy",
          imageSrc: "http://img.b2bpic.net/free-vector/illustration-web-design-template_53876-37642.jpg",
        },
        {
          id: "p2",
          name: "E-commerce Interface",
          price: "UX Design",
          imageSrc: "http://img.b2bpic.net/free-photo/stationery-business-visiting-cards-flat-lay_23-2148500535.jpg",
        },
        {
          id: "p3",
          name: "Operational Audit",
          price: "Consulting",
          imageSrc: "http://img.b2bpic.net/free-photo/view-from-office-supplies-analyze-business-chart-wooden-working-table-background_1421-679.jpg",
        },
        {
          id: "p4",
          name: "SaaS Dashboard Redesign",
          price: "UI/UX",
          imageSrc: "http://img.b2bpic.net/free-vector/smart-home-management_52683-43979.jpg",
        },
        {
          id: "p5",
          name: "Growth Strategy Blueprint",
          price: "Strategy",
          imageSrc: "http://img.b2bpic.net/free-photo/marketing-team-gathering-information-sharing-meeting-study-updates_482257-91201.jpg",
        },
        {
          id: "p6",
          name: "Corporate Identity System",
          price: "Design",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-writing-post-it_23-2149362878.jpg",
        },
      ]}
      title="Selected Projects"
      description="A glimpse into successful collaborations and delivered results."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "120+",
          title: "Projects",
          description: "Delivered successfully",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "45%",
          title: "Growth",
          description: "Average conversion increase",
          icon: TrendingUp,
        },
        {
          id: "m3",
          value: "15+",
          title: "Countries",
          description: "Served globally",
          icon: Globe,
        },
      ]}
      title="Proven Impact"
      description="Measurable results delivered for clients."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Exceptional Insight",
          quote: "Pride is a visionary. Their strategy completely transformed our brand trajectory.",
          name: "Sarah Miller",
          role: "CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-face-portrait-wearing-suit_53876-148135.jpg",
        },
        {
          id: "t2",
          title: "Clear Results",
          quote: "The results speak for themselves. Highly recommend their strategic services.",
          name: "David Chen",
          role: "Founder",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",
        },
        {
          id: "t3",
          title: "Creative Excellence",
          quote: "Their eye for design and strategic logic is unparalleled.",
          name: "Elena Rodriguez",
          role: "Director",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-3354.jpg",
        },
        {
          id: "t4",
          title: "Professionalism",
          quote: "Collaborative, responsive, and deeply knowledgeable.",
          name: "Mark Stevens",
          role: "VP of Growth",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-working-computer-with-data-charts-management-strategy-corporate-office-entrepreneur-using-technology-monitor-research-analysis-design-planning_482257-32048.jpg",
        },
        {
          id: "t5",
          title: "Top Tier Partner",
          quote: "An invaluable asset to our project growth and long-term success.",
          name: "Lisa Wang",
          role: "Product Lead",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-office-center_1303-19605.jpg",
        },
      ]}
      title="Client Feedback"
      description="What partners and clients say about working together."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How does the onboarding process work?",
          content: "We start with a discovery phase to ensure total alignment on goals.",
        },
        {
          id: "q2",
          title: "What is the typical project timeline?",
          content: "Timelines vary depending on scope, but usually range from 4 to 12 weeks.",
        },
        {
          id: "q3",
          title: "Do you offer ongoing consulting?",
          content: "Yes, I offer retainers for long-term strategic guidance.",
        },
      ]}
      title="Common Questions"
      description="Learn more about the collaboration process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Let's collaborate"
      title="Ready to discuss your project?"
      description="Reach out to start a conversation about how we can achieve your goals together."
      buttons={[
        {
          text: "Contact Now",
          href: "mailto:hello@prideagace.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigate",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Work",
              href: "#portfolio",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Pride Agace"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
