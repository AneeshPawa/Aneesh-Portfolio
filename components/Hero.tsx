import Icon from "@/components/Icon";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center relative px-gutter py-xl">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10 opacity-100">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-container-max mx-auto grid md:grid-cols-2 gap-xl items-center w-full">
        <div className="space-y-md text-center md:text-left">
          {profile.openToWork && (
            <div className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-secondary/10 border border-secondary/20">
              <span className="w-2 h-2 rounded-full bg-secondary status-pulse" />
              <span className="text-secondary font-label-md text-label-md">Open to Work</span>
            </div>
          )}

          <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-[56px] font-bold text-on-surface tracking-tight">
            {profile.name}
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto md:mx-0">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap gap-sm justify-center md:justify-start pt-sm">
            <a
              href="#contact"
              className="bg-primary text-on-primary px-lg py-sm rounded-md font-label-md text-label-md hover:brightness-90 transition-all"
            >
              Get in Touch
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary text-primary px-lg py-sm rounded-lg font-label-md text-label-md hover:bg-primary/10 transition-all"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl border-2 border-outline-variant/30 p-2 relative">
            <div className="w-full h-full rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/20 shadow-xl relative">
              <ImagePlaceholder
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                icon="person"
              />
            </div>

            {/* Floating decorative badges */}
            <div className="absolute -top-4 -right-4 bg-surface-container-highest p-sm rounded-xl border border-outline-variant/30 shadow-lg">
              <Icon name="code" className="text-primary" />
            </div>
            <div className="absolute -bottom-2 -left-6 bg-surface-container-highest p-sm rounded-xl border border-outline-variant/30 shadow-lg">
              <Icon name="terminal" className="text-secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
