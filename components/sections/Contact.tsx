"use client";

import { useRef, useState } from "react";
import { profile, socialLinks } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";
import GitHubIcon from "@/components/icons/GitHubIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";
import GlobeIcon from "@/components/icons/GlobeIcon";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  website: GlobeIcon,
  twitter: GlobeIcon,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLButtonElement>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback — just ignore
    }
  };

  return (
    <section id="contact" className="py-24 bg-surface/30" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Contact"
          title="Let's work together"
          description="I'm currently open to new freelance projects. Drop me a line and let's talk about your next mobile or web app."
          centered
        />

        <div className="mx-auto max-w-lg text-center">
          {/* Availability badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Open to freelance projects
          </div>

          {/* Email with copy button */}
          <div className="mb-8 flex items-center justify-center gap-3 rounded-xl border border-border bg-surface px-5 py-4">
            <a
              href={`mailto:${profile.email}`}
              className="text-lg font-mono font-medium text-accent hover:text-cyan-300 transition-colors"
            >
              {profile.email}
            </a>
            <button
              ref={emailRef}
              onClick={copyEmail}
              aria-label="Copy email address"
              className="rounded-md p-1.5 text-muted hover:bg-zinc-800 hover:text-text transition-colors"
            >
              {copied ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-4 w-4 text-green-400"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map(({ label, url, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-muted transition-all hover:border-accent/50 hover:text-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
