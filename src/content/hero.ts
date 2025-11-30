export type Slide = {
  title: string;        // big display line in the banner
  caption?: string;     // small subcopy below
  description?: string; // detailed description text
  href: string;         // navigation link
  image: string;        // /public/*
  alt: string;
};

export const slides: Slide[] = [
  { 
    title: "About Us", 
    caption: "Who We Are", 
    description: "Discover our story, values, and the passionate team behind our innovative solutions. Learn how we've grown from a small startup to a leading creative agency.",
    href: "/about",
    image: "/projects-img-1.jpg", 
    alt: "About Us" 
  },
  { 
    title: "Mission", 
    caption: "Our Purpose", 
    description: "We're committed to delivering exceptional creative solutions that help businesses thrive in today's competitive landscape. Our mission drives everything we do.",
    href: "/mission",
    image: "/projects-img-2.jpg", 
    alt: "Our Mission" 
  },
  { 
    title: "Services", 
    caption: "What We Offer", 
    description: "From branding and design to digital marketing and photography, we provide comprehensive creative services tailored to your unique business needs.",
    href: "/services",
    image: "/projects-img-3.jpg", 
    alt: "Our Services" 
  },
  { 
    title: "Solutions", 
    caption: "How We Help", 
    description: "Custom solutions designed to solve your specific challenges. We combine creativity with strategy to deliver results that exceed expectations.",
    href: "/solutions",
    image: "/projects-img-4.jpg", 
    alt: "Our Solutions" 
  },
  { 
    title: "Team", 
    caption: "Meet The Experts", 
    description: "Get to know the talented individuals who bring creativity, expertise, and passion to every project. Our diverse team is our greatest strength.",
    href: "/team",
    image: "/projects-img-5.jpg", 
    alt: "Our Team" 
  },
  { 
    title: "Vision", 
    caption: "Future Goals", 
    description: "We envision a future where creativity and innovation drive meaningful change. Our vision guides our growth and inspires our work every day.",
    href: "/vision",
    image: "/projects-img-6.jpg", 
    alt: "Our Vision" 
  },
  { 
    title: "Choose Us", 
    caption: "Our Advantage", 
    description: "Experience the difference that comes from working with a team that truly understands your business and is committed to your success.",
    href: "/why-us",
    image: "/projects-img-7.jpg", 
    alt: "Why Choose Us" 
  }
];
