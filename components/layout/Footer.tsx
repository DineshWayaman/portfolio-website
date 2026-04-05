import { profile, socialLinks } from "@/lib/data";
import GitHubIcon from "@/components/icons/GitHubIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";
import GlobeIcon from "@/components/icons/GlobeIcon";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  website: GlobeIcon,
  twitter: GlobeIcon,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted">
            Built with Next.js · © {year}{" "}
            <span className="text-text font-medium">{profile.name}</span> ·{" "}
            {profile.location}
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, url, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted hover:text-accent transition-colors"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
