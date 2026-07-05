import { Sparkles } from "lucide-react";

const BENEFITS = [
  "கால்நடை, மீன் பதனிடல் உப்பாகவும் ஏற்றது",
  "தொழில்துறை பயன்பாடுகளுக்கும் கிடைக்கும்",
  "இயற்கை கனிம உப்பு",
  "விவசாய பயன்பாட்டிற்கும் ஏற்ற உப்பு",
];

export default function Benefits() {
  return (
    <section className="bg-gradient-to-br from-teal-deep to-teal px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-sm font-bold tracking-[0.2em] text-teal-light uppercase">
          நன்மைகள்
        </span>
        <h2 className="mt-2 text-3xl font-black text-gold sm:text-4xl">
          உப்பின் பயன்கள்
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-4 text-left backdrop-blur-sm"
            >
              <Sparkles className="h-5 w-5 flex-shrink-0 text-gold" />
              <span className="text-base font-semibold text-white">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
