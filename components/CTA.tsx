import Icon from "@/components/Icon";
import RevealOnScroll from "@/components/RevealOnScroll";
import { profile } from "@/data/profile";

export default function CTA() {
  return (
    <section className="py-xl px-gutter relative overflow-hidden" id="contact">
      <div className="max-w-container-max mx-auto text-center relative z-10">
        <RevealOnScroll>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-md">
            Ready to build something amazing?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-xl">
            I&apos;m currently looking for new opportunities and collaborations. Whether you have a
            question or just want to say hi, my inbox is always open!
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-sm bg-primary text-on-primary px-lg py-sm md:px-xl md:py-md rounded-xl font-title-md text-title-md md:font-headline-md md:text-headline-md hover:brightness-110 transition-all shadow-lg shadow-primary/20"
          >
            Get In Touch <Icon name="mail" />
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
