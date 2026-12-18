import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa6";

import { Mail } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Contact() {

const contacts = [
  {
    label: "GitHub",
    username: "@johannessitorus",
    href: portfolio.github,
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    username: "Johannes Christian Pratama Sitorus",
    href: portfolio.linkedin,
    Icon: FaLinkedin,
  },
  {
    label: "Instagram",
    username: "@xhcrstj",
    href: portfolio.instagram,
    Icon: FaInstagram,
  },
  {
    label: "Email",
    username: portfolio.email,
    href: portfolio.email
      ? `mailto:${portfolio.email}`
      : "",
    Icon: Mail,
  },
];


  const availableContacts = contacts.filter(
    (contact) => contact.href
  );

  return (
    <div className="page-reveal space-y-12">
      <section className="pt-8">
        <h1 className="text-4xl font-bold text-primary sm:text-5xl lg:text-6xl">
          Contact
        </h1>

        <div className="mt-10 h-px bg-white/10" />
      </section>

      <section aria-label="Contact channels">
        <div className="grid gap-4 md:grid-cols-2">
          {availableContacts.map(
            ({ label, username, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                className="group flex items-center gap-5 rounded-xl border border-white/10 bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-background">
                  <Icon
                    size={22}
                    strokeWidth={1.7}
                    className="text-primary"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 font-mono text-xs text-accent">
                    {label}
                  </p>

                  <p className="break-words text-sm font-medium text-primary">
                    {username}
                  </p>
                </div>

                {label !== "Email" && <span
                  aria-hidden="true"
                  className="text-lg text-accent transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                >
                  ↗
                </span>}
              </a>
            )
          )}
        </div>
      </section>
    </div>
  );
}
