import { Sparkles } from "lucide-react";

export default function WelcomeCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-primary px-5 py-6 text-white">
      {/* Decorative circles */}
      <div className="absolute -right-6 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-10 right-12 h-24 w-24 rounded-full bg-white/10" />

      <div className="relative">
        <p className="flex items-center gap-1.5 text-xs font-medium text-white/80">
          <Sparkles size={14} />
          Made by hand, made in Ghana
        </p>
        <h2 className="mt-2 text-xl font-bold leading-snug">
          Discover crafts with a story
        </h2>
        <p className="mt-1 max-w-[16rem] text-sm text-white/80">
          From batik to pottery, meet the hands behind every piece.
        </p>
      </div>
    </div>
  );
}