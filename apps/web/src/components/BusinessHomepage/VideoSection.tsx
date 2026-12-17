// @ts-nocheck
import { Play, Video } from "lucide-react";

export function VideoSection({ videoLinks, additionalLinks }) {
  const allVideos = [...(videoLinks || []), ...(additionalLinks || [])].filter(
    (link) =>
      link &&
      (link.includes("youtube.com") ||
        link.includes("youtu.be") ||
        link.includes("vimeo.com") ||
        link.includes("video")),
  );

  if (allVideos.length === 0) return null;

  const getYouTubeEmbedUrl = (url) => {
    if (url.includes("youtube.com/watch?v=")) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <div className="bg-linear-to-br from-gray-900 to-blue-900 rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 overflow-hidden">
      <div className="text-center mb-10">
        <div className="inline-flex items-center bg-white/10 backdrop-blur-xs px-6 py-3 rounded-full mb-4">
          <Video size={24} className="text-white mr-3" />
          <span className="text-white font-bold text-lg">Watch Our Work</span>
        </div>
        <h2 className="text-4xl font-black text-white mb-3">Video Gallery</h2>
        <p className="text-xl text-blue-100">See what we do and how we do it</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allVideos.map((video, index) => (
          <div
            key={index}
            className="group relative bg-white/5 backdrop-blur-xs rounded-2xl overflow-hidden border-2 border-white/10 hover:border-white/30 transition-all shadow-xl"
          >
            <div className="relative" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src={getYouTubeEmbedUrl(video)}
                className="absolute top-0 left-0 w-full h-full rounded-2xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
              <Play size={64} className="text-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
