import Image from "next/image";
import { BookOpen, Heart, Sprout, Users } from "lucide-react";

const orbitImages = [
  "/images/story-img1.webp",
  "/images/story-img3.webp",
  "/images/lotus.png",
  "/images/hero-lotus-real.png",
];
const avatarPositions = [
  "left-[9%] top-[115px] max-[550px]:top-[105px]",
  "left-[4%] top-[300px] max-[550px]:top-[245px]",
  "right-[5%] top-[190px] max-[550px]:top-[160px]",
  "right-[12%] top-[370px] max-[550px]:top-[295px]",
];

export default function AboutHeader() {
  return (
    <>
      <section
        className="grid min-h-[560px] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start overflow-hidden bg-black px-[3.35%] pt-[26px] pb-5 text-white max-[900px]:grid-cols-1 max-[900px]:gap-y-8 max-[900px]:px-[6%] max-[900px]:pt-[50px] max-[900px]:pb-5 max-[550px]:pt-[45px] max-[550px]:pb-5"
        aria-labelledby="about-hero-title"
      >
        <div className="relative z-[2] mt-[70px] max-[900px]:mt-4">
          <p className="mb-[30px] flex items-center gap-[10px] text-[#929198] [&_span]:h-[7px] [&_span]:w-[7px] [&_span]:rounded-full [&_span]:bg-[#d4af37]">
            <span /> Our Story
          </p>
          <h1 id="about-hero-title">
            A Safe
            <br />
            Space for Healing
          </h1>
          <p className="mt-[42px] mb-[17px] max-w-[480px] text-[#a5a3ae]">
            Blissfully Healing is a digital wellness platform focused on
            spiritual healing, mental health, and personal reconnection.
            <br />
            <br />
            It is more than an information website. It is a calm, safe, and
            emotionally supportive space where people can learn, heal, connect,
            and grow through blogs, healing stories, support groups, retreats,
            courses, e-books, and inspirational videos.
          </p>
        </div>
        <div
          className="relative flex min-h-[500px] items-start justify-center max-[550px]:mx-[-20px] max-[550px]:min-h-[390px]"
          aria-label="Healing, community, courses and retreats"
        >
          <div className="absolute top-[75px] h-[340px] w-[72%] rotate-[-4deg] rounded-full border border-[#9b7927] before:absolute before:top-[46px] before:right-[75px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#e5c45b] before:shadow-[0_0_12px_#e5c45b] before:content-[''] after:absolute after:bottom-[42px] after:left-[90px] after:h-[7px] after:w-[7px] after:rounded-full after:bg-[#e5c45b] after:shadow-[0_0_12px_#e5c45b] after:content-[''] max-[900px]:w-[76%] max-[550px]:w-[88%] max-[550px]:top-[65px] max-[550px]:h-[250px]" />
          <div className="absolute z-[2] flex items-center gap-3 whitespace-nowrap rounded-xl border border-[#242025] bg-[#0a080b] px-[19px] py-[14px] text-sm font-bold shadow-[0_0_0_1px_#ffffff06] [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#d4af37] max-[550px]:gap-[5px] max-[550px]:p-[9px] max-[550px]:text-[10px] max-[550px]:[&_svg]:h-[14px] max-[550px]:[&_svg]:w-[14px] left-[8%] top-[180px] max-[900px]:left-[8%] max-[550px]:left-0 max-[550px]:top-[145px]">
            <Heart /> Healing
          </div>
          <div className="absolute z-[2] flex items-center gap-3 whitespace-nowrap rounded-xl border border-[#242025] bg-[#0a080b] px-[19px] py-[14px] text-sm font-bold shadow-[0_0_0_1px_#ffffff06] [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#d4af37] max-[550px]:gap-[5px] max-[550px]:p-[9px] max-[550px]:text-[10px] max-[550px]:[&_svg]:h-[14px] max-[550px]:[&_svg]:w-[14px] left-[10%] top-[340px] max-[550px]:left-[3%] max-[550px]:top-[260px]">
            <Users /> Community
          </div>
          <div className="absolute z-[2] flex items-center gap-3 whitespace-nowrap rounded-xl border border-[#242025] bg-[#0a080b] px-[19px] py-[14px] text-sm font-bold shadow-[0_0_0_1px_#ffffff06] [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#d4af37] max-[550px]:gap-[5px] max-[550px]:p-[9px] max-[550px]:text-[10px] max-[550px]:[&_svg]:h-[14px] max-[550px]:[&_svg]:w-[14px] right-[10%] top-[140px] max-[900px]:right-[8%] max-[550px]:right-0 max-[550px]:top-[115px]">
            <BookOpen /> Courses
          </div>
          <div className="absolute z-[2] flex items-center gap-3 whitespace-nowrap rounded-xl border border-[#242025] bg-[#0a080b] px-[19px] py-[14px] text-sm font-bold shadow-[0_0_0_1px_#ffffff06] [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#d4af37] max-[550px]:gap-[5px] max-[550px]:p-[9px] max-[550px]:text-[10px] max-[550px]:[&_svg]:h-[14px] max-[550px]:[&_svg]:w-[14px] right-[8%] top-[330px] max-[550px]:right-0 max-[550px]:top-[255px]">
            <Sprout /> Retreats
          </div>
          {orbitImages.map((src, index) => (
            <Image
              key={src}
              className={`absolute z-[2] h-11 w-11 rounded-full border-[3px] border-[#15121a] object-cover shadow-[0_0_10px_#d4af3766] max-[550px]:h-[30px] max-[550px]:w-[30px] ${avatarPositions[index]}`}
              src={src}
              width={44}
              height={44}
              alt=""
            />
          ))}
          <div className="relative z-[1] h-[480px] w-[328px] overflow-hidden rounded-[31px] border border-[#c6a340] bg-black shadow-[0_0_55px_#d4af3740] max-[550px]:h-[370px] max-[550px]:w-[min(260px,72vw)] max-[550px]:rounded-[24px]">
            <Image
              src="/images/story-img1.webp"
              alt="Meditating woman"
              loading="eager"
              width={900}
              height={1200}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
