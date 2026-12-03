"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  X,
  Play,
  BookOpen,
  Clock3,
} from "lucide-react";
import Image from "next/image";
import CheckOutButton from "@/components/common/checkoutBtn";
import { RememberancePassageSection } from "@/features/public/temples/rememberance/RememberancePassageSection";
import { useCourseDetails, useGetCourses } from "@/hooks/useCourses";
import type { Course } from "@/types/course.definations";

const EMPTY_COURSES: Course[] = [];

export default function RemembrancePage() {
  const [selected, setSelected] = useState<Course | null>(null);
  const [filter, setFilter] = useState("All courses");
  const [menu, setMenu] = useState(false);
  const { data, isLoading, isError, error, refetch } = useGetCourses(1);
  const courses = data?.results ?? EMPTY_COURSES;
  const filters = useMemo(
    () => [
      "All courses",
      ...new Set(courses.map((course) => course.category.name)),
    ],
    [courses],
  );
  const filteredCourses = useMemo(
    () =>
      courses.filter(
        (course) =>
          filter === "All courses" || course.category?.name === filter,
      ),
    [courses, filter],
  );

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
  }, [courses, filter]);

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
              type="button"
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="remember-course-grid">
          {isLoading ? (
            [1, 2, 3].map((item) => (
              <div
                key={item}
                className="remember-glass-card animate-pulse"
                aria-hidden="true"
              />
            ))
          ) : isError && courses.length === 0 ? (
            <div className="col-span-full rounded-xl border border-white/15 bg-black/20 p-8 text-center text-white">
              <p role="alert">
                Unable to load courses: {error.message}
              </p>
              <button
                type="button"
                className="remember-text-link mt-5"
                onClick={() => void refetch()}
              >
                Try again <ArrowUpRight size={16} />
              </button>
            </div>
          ) : filteredCourses.length > 0 ? (
            filteredCourses.map((c, index) => (
              <button
                className="remember-glass-card remember-reveal"
                key={c.id}
                onClick={() => setSelected(c)}
                aria-label={`Explore ${c.title}`}
              >
                <div className="remember-glass-refraction" />
                <div className="remember-card-top">
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(filteredCourses.length).padStart(2, "0")}
                  </span>
                  <ArrowUpRight size={19} />
                </div>
                <div className="remember-card-art">
                  <Image
                    src={c.image || "/silk-purple.svg"}
                    width={400}
                    height={500}
                    alt={c.title}
                    unoptimized={Boolean(c.image?.startsWith("http"))}
                  />
                </div>
                <div className="remember-card-body">
                  <p className="remember-card-eyebrow">
                    {c.category.name} · {c.difficulty}
                  </p>
                  <h3>{c.title}</h3>
                  {/* <p className="remember-card-subtitle">
                    {c.short_description}
                  </p> */}
                  <div className="remember-card-foot">
                    <span>
                      {c.lesson_count}{" "}
                      {c.lesson_count === 1 ? "LESSON" : "LESSONS"}
                    </span>
                    <span>
                      DISCOVER <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-white/70">
              No courses are available in this category yet.
            </p>
          )}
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
        <CourseModal
          key={selected.slug}
          course={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}

function CourseModal({
  course,
  onClose,
}: {
  course: Course;
  onClose: () => void;
}) {
  const {
    data: courseDetails,
    isLoading,
    isError,
    error,
  } = useCourseDetails(course.slug);
  const displayedCourse = courseDetails ?? course;
  const features = displayedCourse.features ?? [];

  return (
    <div
      className="remember-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="remember-course-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="remember-modal-title"
      >
        <button
          type="button"
          className="remember-modal-close"
          onClick={onClose}
          aria-label="Close course details"
        >
          <X size={22} />
        </button>
        <div className="remember-modal-visual">
          <Image
            width={400}
            height={500}
            src={displayedCourse.image || "/silk-purple.svg"}
            alt={displayedCourse.title}
            unoptimized={Boolean(displayedCourse.image?.startsWith("http"))}
          />
          <div className="remember-modal-visual-caption">
            THE LIVING ARCHIVE · {displayedCourse.category.name}
          </div>
        </div>
        <div className="remember-modal-content">
          <span className="remember-kicker">
            {displayedCourse.category.name} · {displayedCourse.difficulty}
          </span>
          <h2 id="remember-modal-title">{displayedCourse.title}</h2>
          <p className="remember-modal-lede">
            {displayedCourse.full_description ||
              displayedCourse.short_description}
          </p>
          <div className="remember-modal-meta">
            <span>
              <BookOpen size={15} />
              {displayedCourse.lesson_count}{" "}
              {displayedCourse.lesson_count === 1 ? "LESSON" : "LESSONS"}
            </span>
            <span>
              <Clock3 size={15} />
              {displayedCourse.duration}
            </span>
          </div>

          {isLoading && (
            <p className="remember-modal-lede" role="status">
              Loading course details…
            </p>
          )}
          {isError && (
            <p className="remember-modal-lede" role="alert">
              Additional course details could not be loaded: {error.message}
            </p>
          )}
          {features.length > 0 && (
            <>
              <h3>What&apos;s included</h3>
              <ul className="remember-outcomes">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          )}

          <CheckOutButton
            id={displayedCourse.id}
            type="course"
            btnName={
              <>
                ENROLL FOR . KES {displayedCourse.price}
                <ArrowUpRight size={18} />
              </>
            }
            className="remember-enroll"
          />
        </div>
      </section>
    </div>
  );
}
