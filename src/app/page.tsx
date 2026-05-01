"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import { Cpu, Layout, Paintbrush, Database, Zap, Code } from "lucide-react";

export default function LandingPage() {
  const navItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="medium"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingInline 
            navItems={navItems}
            brandName="Frontend Dev"
            button={{ text: "Get Started", href: "#contact" }}
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroSplitDoubleCarousel
            title="Building Minimalist Digital Experiences"
            description="I am a frontend developer passionate about creating clean, high-performance, and accessible web interfaces."
            background={{ variant: "plain" }}
            buttons={[{ text: "View Projects", href: "#projects" }, { text: "Contact Me", href: "#contact" }]}
            leftCarouselItems={[{ imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg?_wi=1" }]}
            rightCarouselItems={[{ imageSrc: "http://img.b2bpic.net/free-photo/keyboard-near-monitor-computer-mouse-headphones-table_23-2148040535.jpg" }]}
          />
        </div>

        <div id="about" data-section="about">
          <InlineImageSplitTextAbout
            useInvertedBackground={false}
            heading={[{ type: 'text', content: 'About My Craft' }]}
            buttons={[{ text: 'Learn More', href: '#skills' }]}
          />
        </div>

        <div id="projects" data-section="projects">
          <ProductCardThree
            title="Recent Projects"
            description="A selection of my latest work in React and Next.js."
            gridVariant="bento-grid"
            animationType="slide-up"
            useInvertedBackground={true}
            products={[
              { id: "p1", name: "SaaS Dashboard", price: "Next.js", imageSrc: "http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884874.jpg" },
              { id: "p2", name: "E-commerce Store", price: "TypeScript", imageSrc: "http://img.b2bpic.net/free-photo/phone-14-pro-front-side-arabic-themed-background_187299-35433.jpg?_wi=1" },
              { id: "p3", name: "Portfolio Site", price: "Tailwind", imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg?_wi=1" }
            ]}
            textboxLayout="split"
          />
        </div>

        <div id="skills" data-section="skills">
          <FeatureHoverPattern
            title="Core Skills"
            description="Tools and technologies I use to build modern websites."
            animationType="blur-reveal"
            useInvertedBackground={false}
            textboxLayout="default"
            features={[
              { icon: Cpu, title: "Frontend", description: "React, Next.js, Vue" },
              { icon: Layout, title: "UI/UX", description: "Tailwind, Framer Motion" },
              { icon: Code, title: "Language", description: "TypeScript, JavaScript" },
              { icon: Zap, title: "Performance", description: "Lighthouse, Core Web Vitals" },
              { icon: Database, title: "Backend", description: "Node.js, PostgreSQL" },
              { icon: Paintbrush, title: "Design", description: "Figma, Prototyping" }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplit
            tag="Contact Me"
            title="Let's work together"
            description="I am currently available for new projects. Reach out if you'd like to collaborate!"
            background={{ variant: "plain" }}
            useInvertedBackground={true}
            mediaPosition="right"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBase
            logoText="Frontend Dev"
            columns={[
              { title: "Links", items: [{ label: "GitHub", href: "#" }, { label: "LinkedIn", href: "#" }] },
              { title: "Contact", items: [{ label: "Email", href: "mailto:dev@example.com" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}