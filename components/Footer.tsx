import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/20 w-full transition-all duration-200">
      <div className="flex flex-col md:flex-row justify-between items-center px-gutter py-lg max-w-container-max mx-auto gap-md">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          © {new Date().getFullYear()} {profile.name}. Built with precision.
        </p>
        <div className="flex items-center gap-lg">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
