"use client";
import HeroSection from "@/components/HeroSection";
import SolutionSection from "@/components/SolutionSection";

const solutions = [
  {
    title: "BRAND SOLUTIONS",
    description: "Whether it's on stage, on screen, or on feed — we craft brand solutions that cut through and connect.",
    caseStudyTitle: "",
    caseStudyUrl: ""
  },
  {
    title: "TALK SHOWS",
    description: "Turning conversations into captivating brand narratives, packaging thought leadership with entertainment that audiences actually binge on.",
    caseStudyTitle: "The Rockford Circle",
    caseStudyUrl: "https://www.youtube.com/@THEROCKFORDCIRCLE"
  },
  {
    title: "VIDEO PRODUCTION",
    description: "We transform every moment into a story, blending creative brilliance with cinematic craft to give brands narratives that outlive the campaign itself.",
    caseStudyTitle: "HDFC Life",
    caseStudyUrl: "https://youtu.be/tttqag-zsqk?si=u433fgcsweeydwpv"
  },
  {
    title: "INFLUENCER CAMPAIGNS",
    description: "Pairing the right voices with the right stories, transforming casual scrolls into authentic brand advocacy.",
    caseStudyTitle: "Uber Moto",
    caseStudyUrl: "https://www.instagram.com/p/DJTnNPcntD3/"
  },
  {
    title: "MUSIC VIDEOS",
    description: "We set brands to their own rhythm, blending artistry and storytelling that lingers long after the last note.",
    caseStudyTitle: "Flipkart",
    caseStudyUrl: "https://www.youtube.com/watch?v=GxJEz11P558"
  },
  {
    title: "AD FILMS",
    description: "Crafting ads that don't just sell but stick — weaving strategy and emotion into stories that spark recall and results.",
    caseStudyTitle: "Gala",
    caseStudyUrl: "https://www.youtube.com/watch?v=Yr4y3o5dp04"
  }
];

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection
        title="Solutions"
        subtitle="Crafting brand narratives that cut through the noise and connect with audiences across every platform"
        backgroundImage="/services.jpg"
        className="relative"
      />

      {/* Solutions Content */}
      <div className="relative">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black pointer-events-none" />
        
        {solutions.map((solution, index) => (
          <div key={solution.title} className="relative">
            <SolutionSection
              title={solution.title}
              description={solution.description}
              caseStudyTitle={solution.caseStudyTitle}
              caseStudyUrl={solution.caseStudyUrl}
              index={index}
              className={`${
                index % 2 === 1 ? 'bg-gray-900/20' : 'bg-transparent'
              }`}
            />
            
            {/* Section divider */}
            {index < solutions.length - 1 && (
              <div className="relative px-6 lg:px-12 max-w-7xl mx-auto">
                <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <div className="space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Ready to craft your{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              brand story?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s transform your vision into compelling narratives that resonate, engage, and drive results.
          </p>
          <div className="pt-8">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
              <span className="relative z-10">Start Your Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
