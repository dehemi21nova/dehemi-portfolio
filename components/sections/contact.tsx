"use client";

import type { FormEvent } from "react";
import {
  Mail,
  MapPin,
  PencilLine,
  Phone,
  Send,
  Tag,
  UserRound,
} from "lucide-react";

import { profile } from "@/data/profile";
import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ContactSection() {
  const email = profile.social.email;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email) {
      throw new Error("A contact email address is required to send a message.");
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const mailSubject = encodeURIComponent(`Portfolio contact: ${subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`,
    );

    window.location.href = `mailto:${email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="site-section"
    >
      <div className="site-container grid w-full grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
        <div>
          <h2
            id="contact-heading"
            className="site-section-title"
          >
            Get in{" "}
            <span className="bg-gradient-to-r from-[var(--site-accent-indigo)] via-[var(--site-accent-purple)] to-[var(--site-accent-blue)] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
            Have a project in mind or want to connect? Send me a message and
            I&apos;ll be happy to hear from you.
          </p>

          <div className="mt-8 space-y-5">
            {email && (
              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-4"
              >
                <span className="ui-icon-tile transition-transform group-hover:-translate-y-0.5">
                  <Mail size={23} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground">Email</span>
                  <span className="mt-1 block break-all text-sm text-secondary sm:text-base">
                    {email}
                  </span>
                </span>
              </a>
            )}

            {profile.phone && (
              <a
                href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                className="group flex items-center gap-4"
              >
                <span className="ui-icon-tile transition-transform group-hover:-translate-y-0.5">
                  <Phone size={23} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-foreground">Phone</span>
                  <span className="mt-1 block text-sm text-secondary sm:text-base">
                    {profile.phone}
                  </span>
                </span>
              </a>
            )}

            <div className="flex items-center gap-4">
              <span className="ui-icon-tile">
                <MapPin size={23} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-foreground">Location</span>
                <span className="mt-1 block text-sm text-secondary sm:text-base">
                  {profile.location}
                </span>
              </span>
            </div>
          </div>
        </div>

        <Card variant="interactive" className="overflow-hidden p-0">
          <div className="ui-card__content--raised p-5 sm:p-7 md:p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold text-foreground sm:text-2xl">
              <Send
                size={23}
                aria-hidden="true"
                className="text-[var(--site-accent-purple)]"
              />
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block min-w-0">
                  <span className="mb-2 block text-sm font-semibold text-foreground">
                    Name *
                  </span>
                  <span className="ui-form-control flex h-[54px] items-center gap-3 px-4">
                    <UserRound
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-muted"
                    />
                    <input
                      autoComplete="name"
                      name="name"
                      required
                      placeholder="Your full name"
                      className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                    />
                  </span>
                </label>

                <label className="block min-w-0">
                  <span className="mb-2 block text-sm font-semibold text-foreground">
                    Email *
                  </span>
                  <span className="ui-form-control flex h-[54px] items-center gap-3 px-4">
                    <Mail
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-muted"
                    />
                    <input
                      autoComplete="email"
                      name="email"
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                    />
                  </span>
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-foreground">
                  Subject *
                </span>
                <span className="ui-form-control flex h-[54px] items-center gap-3 px-4">
                  <Tag
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-muted"
                  />
                  <input
                    name="subject"
                    required
                    placeholder="What's this about?"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-foreground">
                  Message *
                </span>
                <span className="ui-form-control flex min-h-36 items-start gap-3 px-4 py-4">
                  <PencilLine
                    size={18}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-muted"
                  />
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project or just say hello..."
                    className="min-w-0 flex-1 resize-y bg-transparent text-sm leading-relaxed outline-none"
                  />
                </span>
              </label>

              <button
                type="submit"
                className={buttonClassName("primary", "lg", "min-h-[54px] w-full rounded-xl")}
              >
                <Send size={18} aria-hidden="true" />
                Send Message
              </button>
            </form>
          </div>
        </Card>
      </div>
    </section>
  );
}
