import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { GlowCard } from "@/components/ui";
import SplitText from "@/components/motion/SplitText";

export const metadata: Metadata = {
  title: "Contact — MayaVerse Infotech",
  description:
    "Every successful brand starts with a conversation. Let's discuss your goals and scale your vision together.",
};

const info = [
  {
    icon: Mail,
    label: "Email",
    value: "mayaverseinfotechofficial@gmail.com",
    href: "mailto:mayaverseinfotechofficial@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 74249 92262",
    href: "tel:+917424992262",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -top-40 right-1/4 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
              Contact Us
            </span>
            <SplitText
              as="h1"
              text="Let's Build Your Growth Story"
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Every successful brand starts with a conversation. Let&apos;s
              discuss your goals and scale your vision together.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Send us a message
              </h2>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Fill out the form below and we&apos;ll get back to you within 24
                hours.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Contact Information
              </h2>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Reach out to us through any of these channels.
              </p>

              <div className="mt-8 space-y-4">
                {info.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a key={item.label} href={item.href}>
                      <GlowCard className="flex items-start gap-4 p-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                            {item.label}
                          </div>
                          <div className="mt-1.5 text-sm font-medium hover:text-primary">
                            {item.value}
                          </div>
                        </div>
                      </GlowCard>
                    </a>
                  );
                })}

                <GlowCard className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Office
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      Office No. 26, Ground Floor, Ostwal Plaza 1, Airport Road,
                      Sundarwas Main Rd, Opp. Central Bank of India, Udaipur,
                      Rajasthan – 313003, India
                    </p>
                  </div>
                </GlowCard>
              </div>

              <div className="mt-10">
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  Connect With Us
                </h3>
                <div className="mt-4 flex gap-3">
                  <a
                    href="https://instagram.com/mayaverseinfotech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    Instagram <ArrowRight className="h-3 w-3" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/mayaverse-infotech-private-limited/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    LinkedIn <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
