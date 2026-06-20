import Icon from "@/components/Icon";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import RevealOnScroll from "@/components/RevealOnScroll";
import { profile } from "@/data/profile";

export default function Projects() {
  return (
    <section className="py-xl px-gutter bg-surface-container-lowest" id="projects">
      <div className="max-w-container-max mx-auto">
        <RevealOnScroll>
          <div className="mb-lg flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Featured Projects</h2>
              <div className="w-16 h-1 bg-primary mt-xs" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-md">
            {profile.projects.map((project) => (
              <div
                key={project.title}
                className="group bg-surface-container border border-outline-variant/20 rounded-xl overflow-hidden hover:border-primary transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden">
                  <ImagePlaceholder
                    src={project.image}
                    alt={`${project.title} preview`}
                    icon="image"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />

                  {(project.liveUrl || project.codeUrl) && (
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-md">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center"
                          aria-label={`View ${project.title} live`}
                        >
                          <Icon name="link" />
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center"
                          aria-label={`View ${project.title} source code`}
                        >
                          <Icon name="code" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-md flex flex-col flex-grow">
                  {project.company && (
                    <p className="font-label-md text-[12px] tracking-wider uppercase text-outline mb-xs font-bold">
                      {project.company}
                    </p>
                  )}
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">
                    {project.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant flex-grow mt-xs">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-xs mt-md">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-code-sm bg-surface-variant text-on-surface-variant px-sm py-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
