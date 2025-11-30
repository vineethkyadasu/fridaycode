export type Slide = {
  title: string;        // big display line in the banner
  caption?: string;     // small subcopy below
  image: string;        // /public/*
  alt: string;
};

export const slides: Slide[] = [
  { 
    title: "Bold ideas_", 
    caption: "Strategy & identity", 
    image: "/projects-img-1.jpg", 
    alt: "Project One" 
  },
  { 
    title: "crafted into", 
    caption: "Design systems", 
    image: "/projects-img-2.jpg", 
    alt: "Project Two" 
  },
  { 
    title: "impactful brands", 
    caption: "Packaging + 3D", 
    image: "/projects-img-3.jpg", 
    alt: "Project Three" 
  },
  { 
    title: "that inspire", 
    caption: "Digital experiences", 
    image: "/projects-img-4.jpg", 
    alt: "Project Four" 
  },
  { 
    title: "and transform", 
    caption: "Brand strategy", 
    image: "/projects-img-5.jpg", 
    alt: "Project Five" 
  },
  { 
    title: "the world", 
    caption: "Creative direction", 
    image: "/projects-img-6.jpg", 
    alt: "Project Six" 
  },
  { 
    title: "around us", 
    caption: "Visual identity", 
    image: "/projects-img-7.jpg", 
    alt: "Project Seven" 
  }
];
