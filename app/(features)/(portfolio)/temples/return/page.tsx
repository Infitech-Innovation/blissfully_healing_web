"use client";

// import type { Metadata } from "next";
// import { createMetadata } from "@/app/seo";
import Reveal from "@/features/public/temples/return/Reveal";
import AlchemyForms from "@/features/public/temples/return/AlchemyForms";
import Image from "next/image";
import { ReturnPassageSection } from "@/features/public/temples/return/FinalPassageSection";

export default function ReturnPage() {
  return (
    <main className="returnTemple return-temple">
      <Reveal />
      <section className="chamber return-chamber">
        <div className="pleatedGold return-pleatedGold" />
        <div className="warmShadow return-warmShadow" />
        <div className="chamberCopy return-chamberCopy">
          <small>TEMPLE IV · RETURN</small>
          <h1>
            THE JOURNEY <br /> OF RETURN
          </h1>
          <h4 style={{ color: "#F5C95F" }}>
            There are places within you
            <br />
            that have always known
            <br />
            <em>the way home.</em>
          </h4>
          {/* <span>Alchemical love · radiance · golden intimacy</span> */}
        </div>
        <div className="chamberLight return-chamberLight" />
        <div className="scrollLine return-scrollLine">ENTER THE CHAMBER ↓</div>
      </section>

      <section className="alchemy return-alchemy" data-reveal>
        <AlchemyForms />
        <div className="alchemyCopy first return-alchemyCopy return-alchemyCopy-first">
          <small>ALCHEMICAL LOVE</small>
          <h1 style={{ color: "#F5C95F" }}>
            Return is not becoming
            <br />
            <em>who you were.</em>
          </h1>
        </div>
        <div className="alchemyCopy second return-alchemyCopy return-alchemyCopy-second">
          <h1 style={{ color: "#F5C95F" }}>
            It is meeting who you are
            <br />
            <em>without abandoning her.</em>
          </h1>
        </div>
        <div className="unionLight return-unionLight" />
      </section>

      <section className="mirrorChapter return-mirror-chapter" data-reveal>
        <div className="mirrorCopy return-mirrorCopy">
          <small>THE MIRROR</small>
          <h1 style={{ color: "#F5C95F" }}>
            What remains
            <br />
            when you stop
            <br />
            <em>performing?</em>
          </h1>
          <h4 style={{ color: "#F5C95F" }} className="mt-16">
            No answer is required. Stay long enough to notice what appears when
            the surface becomes quiet.
          </h4>
        </div>
        {/* <GoldenMirror /> */}
        <div className="return-mirrorArtwork">
          <Image
            src="/images/mirror.webp"
            alt="Mirror Image"
            width={500}
            height={400}
            sizes="(max-width: 850px) 86vw, 50vw"
            className="mirrorImage return-mirrorImage"
          />
        </div>
      </section>

      <section className="hiddenPleats return-hidden-pleats" data-reveal>
        <div
          className="hiddenPleatsBackground return-hiddenPleatsBackground"
          style={{
            background:
              'linear-gradient(rgba(4, 4, 4, 0.2), rgba(4, 4, 4, 0.34)), url("https://plus.unsplash.com/premium_photo-1670044658714-686e136babc0?w=600&auto=format&fit=crop&q=60") center top / cover repeat-y',
            isolation: "isolate",
          }}
        >
          <h1 className="phrase p1 return-phrase return-p1">
            To be witnessed.
          </h1>
          <h1 className="phrase p2 return-phrase return-p2">To be held.</h1>
          {/* <span className="phrase p3 return-phrase return-p3">To be honest.</span> */}
          <h1 className="phrase p4 return-phrase return-p4">To return.</h1>
        </div>
        <div className="pleatTitle return-pleatTitle">
          <small>GOLDEN INTIMACY</small>
          <h1 style={{ color: "#F5C95F" }}>
            There are truths
            <br />
            that only appear
            <br />
            <em>in softness.</em>
          </h1>
        </div>
      </section>

      <section className="privateDoor return-private-door" data-reveal>
        <div className="return-mirrorArtwork">
          <Image
            src="/images/intensvesseion.webp"
            alt="Intensive Image"
            width={400}
            height={400}
            sizes="(max-width: 850px) 86vw, 50vw"
            className="mirrorImage return-mirrorImage"
          />
        </div>
        <div className="privateCopy return-privateCopy">
          <small>WHAT&apos;S WITHIN</small>
          <h1 style={{ color: "#F5C95F" }}>
            THE 1:1
            <br />
            <em>INTENSIVE</em>
          </h1>
          <h4 style={{ color: "#F5C95F" }}>Some work asks for privacy.</h4>
          <h5 style={{ color: "#F5C95F" }}>Continue toward the chamber.</h5>
        </div>
      </section>

      <section className="intensiveIntro return-intensive-intro">
        <div className="beam return-beam" />
        <div className="statement s1 return-statement return-s1" data-reveal>
          <h2 style={{ color: "#F5C95F" }}>01</h2>
          <h1 style={{ color: "#F5C95F" }}>ONE PERSON.</h1>
          <h3>A space held without an audience.</h3>
        </div>
        <div className="statement s2 return-statement return-s2" data-reveal>
          <h2 style={{ color: "#F5C95F" }}>02</h2>
          <h1 style={{ color: "#F5C95F" }}>UNDIVIDED SPACE.</h1>
          <h3>Private room for focused, intentional work.</h3>
        </div>
        <div className="statement s3 return-statement return-s3" data-reveal>
          <h2 style={{ color: "#F5C95F" }}>03</h2>
          <h1 style={{ color: "#F5C95F" }}>DEEPER ATTENTION.</h1>
          <h3>Space for what asks to be met beyond the surface.</h3>
        </div>
        <h3 style={{ color: "#F5C95F" }} className="contentNote return-contentNote">
          Session structure and programme details can be replaced with the final
          client-approved 1:1 Intensive information.
        </h3>
      </section>

      <section className="invitation return-invitation" data-reveal>
        <small>A PRIVATE INVITATION</small>
        <blockquote>
          You do not have to become
          <br />
          someone else
          <br />
          <em>to return home.</em>
        </blockquote>
        <p>1:1 INTENSIVE SESSIONS</p>
        <button>REQUEST AN INTENSIVE</button>
      </section>

      <ReturnPassageSection />
    </main>
  );
}
