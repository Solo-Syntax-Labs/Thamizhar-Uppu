import { Handshake } from "lucide-react";

const TYPES = ["மொத்த உப்பு", "கல் உப்பு", "பதனிடல் உப்பு"];

export default function Pricing() {
  return (
    <section id="products" className="bg-white px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold tracking-[0.2em] text-teal uppercase">
            தயாரிப்புகள் & விலை
          </span>
          <h2 className="mt-2 text-3xl font-black text-teal-deep sm:text-4xl">
            கிடைக்கும் வகைகள் / Available Types
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {TYPES.map((type) => (
            <span
              key={type}
              className="rounded-full bg-teal-light/20 px-5 py-2 text-base font-bold text-teal-deep"
            >
              {type}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-teal-deep p-8 text-center text-white shadow-lg">
            <p className="text-sm font-bold uppercase tracking-wide text-teal-light">
              விலை (1 கிலோ)
            </p>
            <p className="my-3 text-5xl font-black text-gold">₹15</p>
            <p className="text-sm text-sand">1 கிலோவிற்கு</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl bg-sand p-8 text-center shadow-lg">
            <Handshake className="h-10 w-10 text-teal-deep" />
            <p className="mt-3 text-lg font-black text-teal-deep">
              விவசாயி நேரடி விற்பனை
            </p>
            <p className="mt-2 text-sm font-semibold text-ink">
              இடைத்தரகர் இல்லாத நேரடி விலை
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
