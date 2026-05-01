"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="medium"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Projects",
          id: "projects",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="DevFolio"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      logoText="Frontend Developer"
      description="Crafting high-performance, user-centric web experiences with modern technologies."
      buttons={[
        {
          text: "View Projects",
          href: "#projects",
        },
        {
          text: "Contact Me",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="About My Journey"
      description={[
        "I specialize in building scalable, accessible, and high-performance user interfaces. With a strong passion for clean code and intuitive design, I bridge the gap between creative concepts and technical execution.",
        "My core expertise includes React, Next.js, TypeScript, and Tailwind CSS. I enjoy solving complex front-end challenges and creating seamless digital experiences.",
      ]}
    />
  </div>

  <div id="skills" data-section="skills">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "React Development",
          tags: [
            "React",
            "Hooks",
            "Redux",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/keyboard-near-monitor-computer-mouse-headphones-table_23-2148040535.jpg",
          imageAlt: "professional developer workspace",
        },
        {
          id: "s2",
          title: "Modern TypeScript",
          tags: [
            "TS",
            "Type Safety",
            "Efficiency",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg?_wi=2",
          imageAlt: "professional developer workspace",
        },
        {
          id: "s3",
          title: "Tailwind Mastery",
          tags: [
            "CSS",
            "Performance",
            "Design",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/phone-14-pro-front-side-arabic-themed-background_187299-35433.jpg?_wi=1",
          imageAlt: "professional developer workspace",
        },
      ]}
      title="Technical Expertise"
      description="Specializing in the modern JavaScript ecosystem."
    />
  </div>

  <div id="projects" data-section="projects">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "SaaS Dashboard",
          price: "React/Next.js",
          variant: "Web App",
          imageSrc: "http://img.b2bpic.net/free-photo/phone-14-pro-front-side-arabic-themed-background_187299-35433.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "E-commerce Platform",
          price: "TypeScript",
          variant: "Shopping",
          imageSrc: "http://img.b2bpic.net/free-photo/cool-different-types-buttons_23-2150170585.jpg",
        },
        {
          id: "p3",
          name: "Data Analytics Tool",
          price: "Charts.js",
          variant: "Utility",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-modern-laptop-with-rate-charts-display-while-man-woman-working-business-project-design-computer-screen-with-data-chart-information-finance-analysis-desk_482257-40065.jpg",
        },
        {
          id: "p4",
          name: "Portfolio Builder",
          price: "Tailwind",
          variant: "Tool",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-nutritional-counter-app-composition_23-2149880622.jpg",
        },
        {
          id: "p5",
          name: "Cloud CRM Portal",
          price: "Firebase",
          variant: "Business",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884874.jpg",
        },
        {
          id: "p6",
          name: "Interactive Media Gallery",
          price: "Framer",
          variant: "Design",
          imageSrc: "http://img.b2bpic.net/free-photo/technology-hologram-indoors_23-2151833345.jpg",
        },
      ]}
      title="Featured Projects"
      description="Showcasing a selection of recent web development work."
    />
  </div>

  <div id="experience" data-section="experience">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "5+",
          title: "Years Experience",
          items: [
            "Frontend Engineering",
            "UI/UX Design",
            "Best Practices",
          ],
        },
        {
          id: "m2",
          value: "50+",
          title: "Projects Delivered",
          items: [
            "Responsive Apps",
            "Scalable UI",
            "Testing",
          ],
        },
        {
          id: "m3",
          value: "100%",
          title: "Performance Score",
          items: [
            "Lighthouse Audits",
            "Optimized Core",
            "Accessibility",
          ],
        },
      ]}
      title="Professional Milestones"
      description="Measuring impact through code quality and performance metrics."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "CEO, TechLaunch",
          testimonial: "Exceptional frontend work! Delivered high-quality code on time and exceeded expectations.",
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-young-handsome-man-working-laptop_1262-3582.jpg",
        },
        {
          id: "t2",
          name: "Mark D.",
          handle: "CTO, CloudScale",
          testimonial: "A true professional who understands both design and performance. Highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/picture-happy-loving-interracial-couple-posing-attractive-young-caucasian-woman-cheerful-african-guy-neat-clothes-smiling-broadly-expressing-joy-receiving-good-positive-news_343059-1520.jpg",
        },
        {
          id: "t3",
          name: "Emily R.",
          handle: "Founder, GrowthCo",
          testimonial: "Transformed our UI into a sleek, fast experience. The feedback has been amazing.",
          imageSrc: "http://img.b2bpic.net/free-photo/interested-black-man-woolen-elegant-jacket-close-up-portrait-handsome-guy-with-dark-skin-wears-headphones_197531-21842.jpg",
        },
        {
          id: "t4",
          name: "David W.",
          handle: "VP Eng, SoftWorks",
          testimonial: "Excellent technical skills and great communication. A seamless addition to our team.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-looking-camera-smiling-sitting-workplace-desk_482257-5730.jpg",
        },
        {
          id: "t5",
          name: "Linda K.",
          handle: "Design Lead, Creative",
          testimonial: "Delivers beautiful code that respects the design vision perfectly. A dream developer.",
          imageSrc: "http://img.b2bpic.net/free-photo/engineer-helmet-standing-by-factory_1157-35520.jpg",
        },
      ]}
      title="Client Feedback"
      description="Trusted by teams to deliver excellence."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is your main technology stack?",
          content: "I primarily work with React, Next.js, and Tailwind CSS.",
        },
        {
          id: "q2",
          title: "Do you offer freelance services?",
          content: "Yes, I am available for selective freelance projects.",
        },
        {
          id: "q3",
          title: "How do you ensure accessibility?",
          content: "I strictly follow WCAG guidelines and semantic HTML practices.",
        },
      ]}
      title="Common Questions"
      description="Learn more about my development approach."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to bring your digital vision to life? Let's connect."
      buttons={[
        {
          text: "Email Me",
          href: "mailto:hello@devfolio.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="DevFolio"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "LinkedIn",
        href: "https://linkedin.com",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
