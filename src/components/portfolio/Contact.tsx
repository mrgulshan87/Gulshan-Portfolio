import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { Button } from "@/components/ui/button";
import { submitContactMessage } from "@/lib/contact.functions";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);
  const submitMessage = useServerFn(submitContactMessage);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSending(true);

    try {
      const result = await submitMessage({
        data: {
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
        },
      });

      if (!result.success) {
        toast.error(
          result.reason === "rate_limited"
            ? "Please wait a minute before sending another message."
            : "We couldn't save your message. Please try again.",
        );
        return;
      }

      form.reset();
      toast.success("Your message was received. Thank you.");
    } catch {
      toast.error("We couldn't save your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="border-t border-border bg-surface/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle>Get In Touch</SectionTitle>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <form onSubmit={onSubmit} className="space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  Name
                </span>
                <input
                  required
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  className="mt-2 w-full border-0 border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors focus:border-primary"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  Email
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={255}
                  className="mt-2 w-full border-0 border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors focus:border-primary"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Write your message…
              </span>
              <textarea
                required
                name="message"
                rows={6}
                maxLength={4000}
                className="mt-2 w-full resize-y border border-border bg-transparent px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
              />
            </label>
            <Button
              type="submit"
              variant="outline"
              disabled={sending}
              className="h-auto rounded-full border-foreground/40 bg-transparent px-10 py-4 text-sm font-semibold uppercase tracking-widest text-foreground shadow-none transition-all hover:border-primary hover:bg-transparent hover:text-primary"
            >
              {sending ? "Saving…" : "Send Message"}
            </Button>
          </form>

          <div className="space-y-10">
            <Detail icon={<Mail size={18} />} label="Email">
              <a
                href="mailto:gulshankumarkushwaha28@gmail.com"
                className="hover:text-primary transition-colors"
              >
                gulshankumarkushwaha28@gmail.com
              </a>
            </Detail>
            <Detail icon={<Phone size={18} />} label="Phone">
              <a href="tel:+917330652064" className="hover:text-primary transition-colors">
                +91 73306 52064
              </a>
            </Detail>
            <Detail icon={<MapPin size={18} />} label="Location">
              Hyderabad, India
            </Detail>
            <Detail icon={<Linkedin size={18} />} label="LinkedIn">
              <a
                href="https://www.linkedin.com/in/gulshan-kumar-kushwaha-b62282214"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors"
              >
                /in/gulshan-kumar-kushwaha-b62282214
              </a>
            </Detail>
            <Detail icon={<Github size={18} />} label="GitHub">
              <a
                href="https://github.com/mrgulshan87"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors"
              >
                /mrgulshan87
              </a>
            </Detail>
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="mt-3 text-xl font-medium text-foreground">{children}</div>
    </div>
  );
}
