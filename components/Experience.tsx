import RevealOnScroll from "@/components/RevealOnScroll";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section className="py-xl px-gutter bg-surface-container-lowest" id="experience">
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll>
          <div className="mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Experience</h2>
            <div className="w-16 h-1 bg-primary mt-xs" />
          </div>

          <div className="space-y-md">
            {profile.experience.map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="group relative p-md bg-surface-container border border-outline-variant/20 rounded-xl hover:border-primary transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-sm">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">
                      {item.role}
                    </h3>
                    <p className="text-primary font-label-md text-label-md">
                      {item.company} • {item.period}
                    </p>
                  </div>
                  <span className="w-fit px-sm py-xs rounded-full bg-primary/10 text-primary font-label-md text-label-md border border-primary/20 whitespace-nowrap">
                    {item.type}
                  </span>
                </div>
                <p className="mt-md font-body-md text-body-md text-on-surface-variant max-w-3xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
