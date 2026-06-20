import Icon from "@/components/Icon";
import RevealOnScroll from "@/components/RevealOnScroll";
import { profile } from "@/data/profile";

const ACCENT_TEXT: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  outline: "text-outline",
};

const ACCENT_HOVER: Record<string, string> = {
  primary: "hover:text-primary",
  secondary: "hover:text-secondary",
  tertiary: "hover:text-tertiary",
  outline: "hover:text-on-primary-container",
};

export default function Skills() {
  return (
    <section className="py-xl px-gutter" id="skills">
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll>
          <div className="mb-lg text-center">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Technical Arsenal</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
              Technologies I work with to bring ideas to life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-md">
            {profile.skills.map((category) => (
              <div
                key={category.name}
                className="p-md bg-surface-container border border-outline-variant/20 rounded-xl"
              >
                <div className={`flex items-center gap-sm mb-md ${ACCENT_TEXT[category.accent]}`}>
                  <Icon name={category.icon} />
                  <h3 className="font-label-md text-label-md font-bold uppercase tracking-wider">
                    {category.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-xs">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-sm py-xs rounded bg-surface-container-highest border border-outline-variant/30 text-on-surface font-code-sm text-code-sm transition-colors ${ACCENT_HOVER[category.accent]}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
