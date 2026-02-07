import type { Metadata } from "next";
import Link from "next/link";
import { AboutIllustration } from "@/components/illustrations";

export const metadata: Metadata = {
  title: "About",
  description:
    "FoosLife is the leading online platform for professional foosball tactics, match analysis, and the competitive table football community.",
};

export default function AboutPage() {
  return (
    <>
      <section className="category-header">
        <div className="category-header-inner">
          <div>
            <span className="section-label section-label--light">
              Who We Are
            </span>
            <h1>About FoosLife</h1>
            <p>
              FoosLife was founded by competitive table football players who
              saw a gap in the community: there was no single destination for
              high-quality tactical content, in-depth match analysis, and
              professional-level coaching material. We set out to build the
              resource we wished existed when we were grinding our way through
              regional qualifiers and national championships. Today, FoosLife
              serves thousands of players across Europe and beyond — from
              ambitious beginners stepping up to their first sanctioned
              tournament, to seasoned veterans refining their 3-bar snake
              technique.
            </p>
          </div>
          <AboutIllustration />
        </div>
      </section>

      <section className="about-section">
        <div className="about-section-inner">
          <span className="section-label">What We Cover</span>
          <h2 className="section-title">Our Focus Areas</h2>

          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-icon">&#9889;</div>
              <h3>Tactics &amp; Strategy</h3>
              <p>
                Detailed breakdowns of offensive and defensive systems used at
                the highest level. We cover pull shots, push kicks, bank
                series, 5-bar passing lanes, goalie shuffles, and aerial
                techniques — with frame-by-frame analysis and actionable
                practice drills you can take to the table tonight.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">&#127942;</div>
              <h3>Match Reports</h3>
              <p>
                Comprehensive coverage from professional tournaments, national
                league fixtures, and international championships. Our match
                reports go beyond the scoreline — we break down key moments,
                tactical shifts, and the individual brilliance that decided
                each set. From the Pro Tafelvoetbal League to ITSF World Cup
                qualifiers.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">&#127929;</div>
              <h3>Culture &amp; Community</h3>
              <p>
                The foosball world is built on passionate communities in bars,
                clubs, and tournament halls. We spotlight player profiles, gear
                reviews of the latest Leonhart and Bonzini tables, the history
                of competitive table football, and the stories that make this
                sport more than just a game — it&apos;s a lifestyle.
              </p>
            </div>
          </div>

          <div className="community-cta">
            <h2>Become a Contributor</h2>
            <p>
              FoosLife thrives on the knowledge of the community. If you&apos;re
              a coach, a competitive player, or a tournament organizer with
              insights to share — we want to hear from you. Submit your own
              tactical breakdowns, match reports from your local league, or
              opinion pieces on the state of competitive foosball.
            </p>
            <Link href="/contact" className="hero-cta hero-cta--primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
