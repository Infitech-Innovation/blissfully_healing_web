import { FinalScrollPassage } from "@/features/public/temples/scrolls/FinalScrollPassage";
import ScrollBlogs from "@/features/public/temples/scrolls/ScrollBlogs";
import ScrollVideos from "@/features/public/temples/scrolls/ScrollVideos";

export default function page() {
  return (
    <div>
      <ScrollBlogs />
      <ScrollVideos />
      <FinalScrollPassage />
    </div>
  );
}
