import { motion } from "framer-motion";
import { fontDisplay } from "./styles";

export function SilenceSection() {
  return (
    <section
      id="silence"
      className="relative grid min-h-[65vh] place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_10%,rgba(198,161,91,0.08),transparent_25rem),#080808] px-[2vw] py-8"
    >
      <div className="absolute bottom-0 left-[-8vw] top-[8%] w-[32vw] max-w-[32rem] rounded-t-[48%] border border-b-0 border-[#c6a15b1f]" />
      <div className="absolute bottom-0 right-[-8vw] top-[8%] w-[32vw] max-w-[32rem] rounded-t-[48%] border border-b-0 border-[#c6a15b1f]" />
      <motion.blockquote
        className={`${fontDisplay} relative z-[2] m-0 max-w-[70rem] text-center text-[clamp(2.25rem,6.8vw,7.4rem)] leading-[1.05]`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 1.4 }}
      >
        Stillness is not empty.
        <em className="mt-4 block font-normal text-[#f1d79b]">
          It is where your soul remembers itself.
        </em>
      </motion.blockquote>
    </section>
  );
}
