import Image from "next/image";

import { EditorialSection } from "@/components/primitives/EditorialSection";
import { Reveal } from "@/components/primitives/Reveal";

interface Recommendation {
  name: string;
  role: string;
  relationship: string;
  date: string;
  avatar: string;
  quote: string;
}

const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Annisa Yuliana Rahma Putri",
    role: "System Analyst",
    relationship: "Senior · Not Direct Manager",
    date: "Dec 2026",
    avatar: "/images/endorsements/annisa-yuliana-rahma-putri.webp",
    quote:
      "I had a great experience working with Arman as our Lead UI/UX. He is very solution-oriented and always brings a clear perspective to product design. Arman stood out for his structured approach, adaptability, and ability to learn new things quickly. As a lead, he guides the team well and is always ready to help find practical solutions. Beyond his technical and leadership strengths, he was always open to UI/UX discussions and generously shared new insights whether related to design or emerging tech trends, which greatly enriched our collaboration. I gladly recommend him to any team looking for a strong and reliable design lead.",
  },
  {
    name: "Pei-Syuan Jhang",
    role: "Librarian",
    relationship: "Cross-Company Partner · Infogito",
    date: "Jan 2024",
    avatar: "/images/endorsements/pei-syuan-jhang.webp",
    quote:
      "Working with Armansyah Hakim at Infogito was a rewarding experience, where his role as Project Manager and UX/UI Design Leader truly showcased his talent and responsibility. Armansyah's expertise in agile methodologies and UX/UI design significantly contributed to our team's success in innovating AI features for our mobile app. His leadership fostered a collaborative environment, making every project not just a task, but an opportunity for creative and technical growth. I highly recommend Armansyah for his exceptional skills and effective team management.",
  },
  {
    name: "Jing Wei Chai",
    role: "Software Engineer (React / React Native)",
    relationship: "Direct Manager",
    date: "Nov 2022",
    avatar: "/images/endorsements/jing-wei-chai.webp",
    quote:
      "Hakim is someone with a humble attitude and hard work. With his vital design skill, he can develop designs on various styling and theme. I will recommend it to another potential employer.",
  },
  {
    name: "Abdillah F",
    role: "Software Developer",
    relationship: "Engineering Teammate",
    date: "Oct 2022",
    avatar: "/images/endorsements/abdillah-f.webp",
    quote:
      "Someone with a good attitude, a hard worker and as a UI/UX Designer he has good pixels perfectly. I am delighted to have worked with him and have no hesitation in recommending him to potential employers.",
  },
];

const linkedinRecommendationsUrl =
  "https://www.linkedin.com/in/armansyah-hakim-7422bab5/";

export function SocialProofSection() {
  return (
    <EditorialSection id="endorsements" label="Endorsements">
      <div className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-display max-w-2xl text-2xl leading-snug sm:text-[2rem]">
              Trusted by engineers, direct managers, and cross-functional partners.
            </h2>

            <a
              href={linkedinRecommendationsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>Verify on LinkedIn</span>
              <span
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {RECOMMENDATIONS.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <blockquote className="flex h-full flex-col justify-between gap-6 border border-border p-6 md:p-8">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <footer className="flex items-center gap-3.5 border-t border-border pt-4">
                  <Image
                    src={item.avatar}
                    alt={`${item.name} profile photo`}
                    width={44}
                    height={44}
                    className="size-11 shrink-0 rounded-full border border-border object-cover"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {item.role}
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/80">
                      {item.relationship} · {item.date}
                    </div>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </EditorialSection>
  );
}
