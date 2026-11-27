"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  X,
  Play,
  BookOpen,
  Clock3,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";
import { RememberancePassageSection } from "@/features/public/temples/rememberance/RememberancePassageSection";

type Course = {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  category: string;
  chapters: number;
  duration: string;
  image: string;
  description: string;
  lessons: string[];
  outcomes: string[];
};
const courses: Course[] = [
  {
    id: 1,
    eyebrow: "PHOENIX RISING PART I",
    title: "The Art of Remembering",
    subtitle: "Return to the parts of you that have always known.",
    category: "Self-discovery",
    chapters: 6,
    duration: "Self-paced",
    image: "/silk-purple.svg",
    description:
      "An invitation to explore the memories, inherited stories and quiet patterns that shape how you see yourself.",
    lessons: [
      "The stories we carry",
      "Listening to the inner voice",
      "Patterns and protection",
      "What belongs to you",
      "The practice of remembrance",
      "Choosing what comes next",
    ],
    outcomes: [
      "Recognise personal patterns with greater clarity",
      "Create space for reflection and self-inquiry",
      "Explore what you wish to carry forward",
    ],
  },
  {
    id: 2,
    eyebrow: "PHOENIX RISING PART II",
    title: "Inherited Stories",
    subtitle: "Understand what was handed down. Choose what remains.",
    category: "Ancestry",
    chapters: 5,
    duration: "Self-paced",
    image: "/silk-rose.svg",
    description:
      "A reflective course about the beliefs and narratives that can travel through families, and the freedom to meet them with curiosity.",
    lessons: [
      "Where our stories begin",
      "Belonging and identity",
      "The language of inheritance",
      "Rewriting the narrative",
      "A new chapter",
    ],
    outcomes: [
      "Reflect on inherited narratives",
      "Identify beliefs that no longer serve you",
      "Develop a personal reflection practice",
    ],
  },
  {
    id: 3,
    eyebrow: "PHOENIX RISING PART III",
    title: "Becoming Sovereign",
    subtitle: "A quieter kind of power begins within.",
    category: "Personal growth",
    chapters: 7,
    duration: "Self-paced",
    image: "/silk-lilac.svg",
    description:
      "A guided journey into self-trust, personal boundaries and making decisions that reflect who you are becoming.",
    lessons: [
      "The self beneath expectations",
      "A relationship with your voice",
      "Trusting your own knowing",
      "Boundaries as care",
      "The courage to choose",
      "A practice of presence",
      "Living from within",
    ],
    outcomes: [
      "Strengthen self-reflection",
      "Explore personal boundaries",
      "Build a more intentional daily practice",
    ],
  },
];
const filters = [
  "All courses",
  "Self-discovery",
  "Ancestry",
  "Personal growth",
];

export default function RemembrancePage() {
  const [selected, setSelected] = useState<Course | null>(null);
  const [filter, setFilter] = useState("All courses");
  const [expanded, setExpanded] = useState<number | null>(0);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".remember-reveal").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [filter]);
  const openCourse = (course: Course) => {
    setSelected(course);
    setExpanded(0);
  };
  return (
    <main>
      {menu && (
        <div className="remember-mini-menu">
          <a href="#remember-collection" onClick={() => setMenu(false)}>
            Explore courses
          </a>
          <a href="#remember-experience" onClick={() => setMenu(false)}>
            The experience
          </a>
          <a href="#remember-invitation" onClick={() => setMenu(false)}>
            Begin here
          </a>
        </div>
      )}
      <section id="remember-top" className="remember-hero">
        <div className="remember-hero-art" aria-hidden="true">
          <div className="remember-hero-halo" />
          <div className="remember-silk-shape silk-one" />
          <div className="remember-silk-shape silk-two" />
          <div className="remember-silk-shape silk-three" />
        </div>
        <div className="remember-hero-content">
          <p className="remember-kicker remember-reveal">THE LIVING ARCHIVE</p>
          <h1 className="remember-reveal">
            Remember
            <br />
            <em>who you are.</em>
          </h1>
          <p className="remember-hero-desc remember-reveal">
            An intimate space for learning, reflection and the stories that
            shape us. Discover the courses within the Temple of Remembrance.
          </p>
          <a className="remember-text-link reveal" href="#remember-collection">
            EXPLORE THE COURSES <ArrowDown size={16} />
          </a>
        </div>
      </section>
      <section className="remember-transition">
        <h1 className="remember-reveal">
          Some things are not taught.
          <br />
          <em>They are remembered.</em>
        </h1>
        <h4 className="remember-transition-number">01 — THE COLLECTION</h4>
      </section>
      <section id="remember-collection" className="remember-collection">
        <div className="remember-collection-heading remember-reveal">
          <div>
            <p className="remember-kicker">THE REMEMBRANCE COLLECTION</p>
            <h1 style={{color:"#FFDF6E"}}>
              Enter a deeper
              <br />
              <em>understanding.</em>
            </h1>
          </div>
          <p>
            Thoughtfully created learning experiences for the journey inward.
            Choose the one that speaks to you.
          </p>
        </div>
        <div
          className="remember-filter-row"
          role="group"
          aria-label="Filter courses"
        >
          {filters.map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="remember-course-grid">
          {courses
            .filter((c) => filter === "All courses" || c.category === filter)
            .map((c) => (
              <button
                className="remember-glass-card remember-reveal"
                key={c.id}
                onClick={() => openCourse(c)}
                aria-label={"Explore " + c.title}
              >
                <div className="remember-glass-refraction" />
                <div className="remember-card-top">
                  <span>
                    0{c.id} / 0{courses.length}
                  </span>
                  <ArrowUpRight size={19} />
                </div>
                <div className="remember-card-art">
                  <Image
                    src={c.image}
                    width={400}
                    height={500}
                    alt="Abstract folded silk"
                  />
                </div>
                <div className="remember-card-body">
                  <p className="remember-card-eyebrow">{c.eyebrow}</p>
                  <h3>{c.title}</h3>
                  <p className="remember-card-subtitle">{c.subtitle}</p>
                  <div className="remember-card-foot">
                    <span>{c.chapters} CHAPTERS</span>
                    <span>
                      DISCOVER <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
        </div>
      </section>
      <section id="remember-experience" className="remember-experience">
        <div
          className="remember-experience-image"
          role="img"
          aria-label="Deep purple folded silk"
        >
          <div className="remember-experience-silk" />
        </div>
        <div className="remember-experience-copy reveal">
          <p className="remember-kicker">BEYOND THE LESSON</p>
          <h1 style={{ color: "#F5C95F" }}>
            Learning that
            <br />
            stays <em>with you.</em>
          </h1>
          <h3 className="mt-16" style={{ color: "#F5C95F" }}>
            Move at your own pace. Pause when you need to. Return to a lesson, a
            thought, or a question whenever it calls you back.
          </h3>
          <div className="remember-experience-points">
            <div>
              <BookOpen size={19} />
              <h4>Thoughtful, chapter-based learning</h4>
            </div>
            <div>
              <Play size={19} />
              <h4>Room for reflection and practice</h4>
            </div>
            <div>
              <Clock3 size={19} />
              <h4>A journey that moves at your pace</h4>
            </div>
          </div>
        </div>
      </section>
      <section className="remember-statement">
        <span className="remember-kicker remember-reveal">
          A MOMENT OF REFLECTION
        </span>
        <h1 className="remember-reveal">
          You can honour
          <br />
          where you come from
          <br />
          <em>without staying there.</em>
        </h1>
      </section>
      <RememberancePassageSection />
      {/* <section id="remember-invitation" className="remember-invitation"><div className="remember-invitation-light" /><div className="remember-invitation-inner remember-reveal"><span className="remember-kicker">THE TEMPLE OF REMEMBRANCE</span><h2>Your next chapter<br /><em>begins within.</em></h2><a href="#remember-collection" className="remember-invitation-cta">DISCOVER YOUR COURSE <MoveUpRight size={17} /></a></div><div className="remember-invitation-bottom"><span>BLISSFULLY HEALING</span><span>REMEMBRANCE · THE LIVING ARCHIVE</span></div></section> */}
      {selected && (
        <div
          className="remember-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <section
            className="remember-course-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="remember-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close course details"
            >
              <X size={22} />
            </button>
            <div className="remember-modal-visual">
              <Image
                width={400}
                height={500}
                src={selected.image}
                alt="Purple silk course artwork"
              />
              <div className="remember-modal-visual-caption">
                THE LIVING ARCHIVE · VOLUME 0{selected.id}
              </div>
            </div>
            <div className="remember-modal-content">
              <span className="remember-kicker">{selected.eyebrow}</span>
              <h2 id="remember-modal-title">{selected.title}</h2>
              <p className="remember-modal-lede">{selected.description}</p>
              <div className="remember-modal-meta">
                <span>
                  <BookOpen size={15} />
                  {selected.chapters} CHAPTERS
                </span>
                <span>
                  <Clock3 size={15} />
                  {selected.duration}
                </span>
              </div>
              <h3>What you&apos;ll explore</h3>
              <ul className="remember-outcomes">
                {selected.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <h3>Inside the course</h3>
              <div className="remember-chapters">
                {selected.lessons.map((lesson, i) => (
                  <button
                    key={lesson}
                    className="remember-chapter"
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    aria-expanded={expanded === i}
                  >
                    <span>0{i + 1}</span>
                    <span>
                      {lesson}
                      {expanded === i && (
                        <small>
                          Lesson preview. Full content will be available in the
                          learning platform.
                        </small>
                      )}
                    </span>
                    <ChevronDown
                      size={16}
                      className={expanded === i ? "rotated" : ""}
                    />
                  </button>
                ))}
              </div>
              <button
                className="remember-enroll"
                onClick={() =>
                  alert(
                    "Enrolment will be available once the Blissfully Healing course catalogue and payment system are connected.",
                  )
                }
              >
                ENROL IN THIS COURSE <ArrowUpRight size={18} />
              </button>
              <button
                className="remember-back-link"
                onClick={() => setSelected(null)}
              >
                <ArrowLeft size={15} /> BACK TO THE COLLECTION
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
