"use client";

import VoyageWorld from "@/features/public/temples/voyage/VoyageWorld";
import StorySync from "@/features/public/temples/voyage/StorySync";
import { VoyagePassageSection } from "@/features/public/temples/voyage/FinalPassageSection";
import { useGetRetreats } from "@/hooks/useRetreats";
import { RetreatList } from "@/types/retreats.definations";
import { RegisterButton } from "./RegisterButton";

const EMPTY_RETREATS: RetreatList[] = [];
const VOYAGE_CHAPTER =
  "relative pointer-events-none max-[850px]:grid max-[850px]:content-center max-[850px]:min-h-svh max-[850px]:px-[6vw] max-[850px]:py-[80px]";
const VOYAGE_COPY =
  "voyage-copy absolute opacity-[var(--op,0)] [transition:opacity_.3s_ease,transform_.6s_ease] [text-shadow:0_3px_35px_#000c] max-[850px]:relative max-[850px]:inset-auto max-[850px]:w-full max-[850px]:transform-none max-[850px]:[translate:none] max-[850px]:opacity-100";

export default function VoyagePage() {
  const { data: staysData } = useGetRetreats();
  const stays = staysData?.results ?? EMPTY_RETREATS;
  // 1. Optional Loading state (using the skeleton we made earlier)
  console.log("retreat data", stays);
  //   if (isLoading) return <RetreatSkeleton />;
  if (!stays || stays.length === 0) return null;

  return (
    <div className="voyage-voyage relative min-h-svh overflow-x-clip bg-[#020604]">
      <VoyageWorld retreats={stays} />
      <StorySync />

      <div className="voyage-windowOverlay">
        <div className="voyage-windowCutout" />
      </div>

      <div className="relative z-[4]">
        <section
          className={`${VOYAGE_CHAPTER} min-h-[145vh]`}
          data-voyage-chapter
        >
          <div
            className={`${VOYAGE_COPY} left-1/2 top-[46%] w-[min(1100px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center`}
          >
            <small className="text-[8px] tracking-[0.34em] text-[#c3b37d]">
              TEMPLE V · VOYAGE
            </small>
            <h1 className="text-white">
              Sometimes healing asks us
              <br />
              <em className="italic text-[#a8c6aa]">
                to leave what is familiar.
              </em>
            </h1>
            <p className="max-w-[610px] font-[family-name:var(--display)] text-[23px] leading-[1.5] text-[#d4ddd1] italic">
              Not to escape your life. To create enough distance to hear
              yourself again.
            </p>
            <span className="mt-[34px] block text-[7px] tracking-[0.23em] text-[#e6e5d5]">
              BEGIN THE VOYAGE ↓
            </span>
          </div>
        </section>

        <section
          className={`${VOYAGE_CHAPTER} min-h-[125vh]`}
          data-voyage-chapter
        >
          <div
            className={`${VOYAGE_COPY} left-1/2 top-1/2 w-[min(1100px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center`}
          >
            <h2 className="voyage-bigQuote my-[7vh]">
              Some journeys change
              <br />
              <em className="italic text-[#a8c6aa]">where you are.</em>
            </h2>
            <h2 className="voyage-bigQuote my-[7vh]">
              Others change
              <br />
              <em className="italic text-[#a8c6aa]">how you return.</em>
            </h2>
          </div>
        </section>

        {stays.map((stay, index) => (
          <section
            key={stay.title}
            className={`${VOYAGE_CHAPTER} min-h-[130vh]`}
            data-voyage-chapter
            data-voyage-retreat-index={index}
          >
            <div
              className={`${VOYAGE_COPY} w-[min(720px,80vw)] max-[850px]:text-left ${index % 2 === 0 ? "left-[7vw] top-[26%] text-left" : "right-[7vw] top-[28%] text-right"}`}
            >
              <small className="text-[8px] tracking-[0.34em] text-[#c3b37d]">
                {stay.category_label}
              </small>
              <h1 className="text-white">
                {/* Put down what
                <br />
                you have been
                <br />
                <em>carrying.</em> */}
                {stay.title}
              </h1>
              <h4 className="text-white">{stay.short_description}</h4>

              <div
                className={`text-white ${index % 2 === 0 ? "text-left" : "text-right"}`}
              >
                <h2>KES {stay.price}</h2>
              </div>

              <div
                className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"} max-[850px]:justify-start`}
              >
                <RegisterButton slug={stay.slug} price={stay.price} />
              </div>
            </div>
          </section>
        ))}

        {/* // <section className="voyage-chapter voyage-release" data-voyage-chapter>
        //   <div className="voyage-copy voyage-left">
        //     <small>01 · RELEASE</small>
        //     <h1 className="text-white">Put down what<br />you have been<br /><em>carrying.</em></h1>
        //     <h4 style={{color:"#fff"}}>Open water. Space from routine. A place for the body to soften and the mind to become quieter.</h4>
        //   </div>
        // </section>

        // <section className="voyage-chapter voyage-stillness" data-voyage-chapter>
        //   <div className="voyage-copy voyage-right">
        //     <small>02 · STILLNESS</small>
        //     <h1 className="text-white">Hear what remains<br />when the noise<br /><em>falls away.</em></h1>
        //     <h4 style={{color:"#fff"}}>A slower landscape for reflection, rest and listening inward.</h4>

        //   </div>
        // </section>

        // <section className="voyage-chapter voyage-reconnect" data-voyage-chapter>
        //   <div className="voyage-copy voyage-left">
        //     <small>03 · RECONNECT</small>
        //     <h1 className="text-white">With your body.<br />With yourself.<br /><em>With what matters.</em></h1>
        //     <h4 style={{color:"#fff"}}>Nature becomes part of the practice: breath, movement, quiet and reconnection.</h4>
        //   </div>
        // </section> */}

        <section
          className={`${VOYAGE_CHAPTER} min-h-[110vh]`}
          data-voyage-chapter
        >
          <div
            className={`${VOYAGE_COPY} left-1/2 top-[48%] w-[min(1100px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center`}
          >
            <small className="text-[8px] tracking-[0.34em] text-[#c3b37d]">
              THE TURN INWARD
            </small>
            <h1 className="text-white">
              You can travel far
              <br />
              and still carry
              <br />
              <em className="italic text-[#a8c6aa]">everything with you.</em>
            </h1>
            <h4 className="text-white">This is where the voyage changes.</h4>
          </div>
        </section>

        <section
          className={`${VOYAGE_CHAPTER} min-h-[145vh]`}
          data-voyage-chapter
        >
          <div
            className={`${VOYAGE_COPY} left-[7vw] top-[26%] w-[min(720px,80vw)] text-left`}
          >
            <small className="text-[8px] tracking-[0.34em] text-[#c3b37d]">
              BODY · MIND · SPIRIT · SELF
            </small>
            <h1 className="text-white">
              Healing is not always
              <br />
              about becoming more.
            </h1>
            <h4 className="text-white">
              Sometimes it is about returning
              <br />
              <em className="italic text-[#a8c6aa]">
                to what was already there.
              </em>
            </h4>
          </div>
        </section>

        <section
          className={`${VOYAGE_CHAPTER} min-h-[125vh]`}
          data-voyage-chapter
        >
          <div
            className={`${VOYAGE_COPY} left-1/2 top-[46%] w-[min(1100px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center`}
          >
            <small className="text-[8px] tracking-[0.34em] text-[#c3b37d]">
              THE JOURNEY INWARD
            </small>
            <h1 className="voyage-arrivalTitle">ARRIVAL</h1>
            <h4 className="text-white">
              You travelled far enough
              <br />
              <em className="italic text-[#a8c6aa]">to meet yourself again.</em>
            </h4>
          </div>
        </section>

        {/* <section className="voyage-chapter voyage-retreats" data-voyage-chapter>
          <div className="voyage-copy voyage-left voyage-retreatCopy">
            <small>WHAT&apos;S WITHIN · RETREATS</small>
            <h1 className="text-white">
              Journeys created
              <br />
              for <em>healing.</em>
            </h1>
            <h4 style={{ color: "#fff" }}>
              Each retreat is a destination with an inner purpose: space to step
              away, reflect, reconnect and return.
            </h4>
            <div className="voyage-retreatRow">
              <span>UPCOMING VOYAGE · 01</span>
              <strong>RELEASE</strong>
              <em>Destination · Dates · Programme</em>
            </div>
            <div className="voyage-retreatRow">
              <span>UPCOMING VOYAGE · 02</span>
              <strong>RETURN</strong>
              <em>Destination · Dates · Programme</em>
            </div>
          </div>
        </section> */}

        <section
          className={`${VOYAGE_CHAPTER} min-h-[135vh]`}
          data-voyage-chapter
        >
          <div
            className={`${VOYAGE_COPY} left-1/2 top-[46%] w-[min(1100px,88vw)] -translate-x-1/2 -translate-y-1/2 text-center`}
          >
            <p className="voyage-bigQuote max-w-[610px] font-[family-name:var(--display)] text-[23px] leading-[1.5] text-[#d4ddd1] italic">
              You may return
              <br />
              to the same life.
            </p>
            <h1 className="text-white">
              But you do not have to
              <br />
              return as the
              <br />
              <em className="italic text-[#a8c6aa]">same person.</em>
            </h1>
            <button className="pointer-events-auto mt-7 border border-[#cabb7b59] bg-[#08130e9a] px-[22px] py-[15px] text-[8px] tracking-[0.22em] text-[#eef1e7]">
              BEGIN YOUR RETREAT →
            </button>
            <span className="mt-[14vh] block text-[7px] tracking-[0.23em] text-[#97a293]">
              TEMPLE OF VOYAGE · BLISSFULLY HEALING
            </span>
          </div>
        </section>

        <VoyagePassageSection />
      </div>
    </div>
  );
}
