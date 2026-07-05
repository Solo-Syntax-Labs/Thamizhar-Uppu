import { Sun, Droplets, CheckCircle2, Truck } from "lucide-react";

const FEATURES = [
  {
    icon: Sun,
    title: "இயற்கை சூரிய வெப்பம்",
    text: "ரசாயனங்கள் எதுவும் சேர்க்கப்படவில்லை — சுத்தமான இயற்கை முறை",
  },
  {
    icon: Droplets,
    title: "பாறை கிணறு உப்பு நீர்",
    text: "கடற்கரைக்கு அருகில் உள்ள பாறை கிணற்றில் இருந்து இயற்கையான உவர் நீர் எடுக்கப்பட்டு சுத்தமாக உப்பு தயாரிக்கப்படுகிறது",
  },
  {
    icon: CheckCircle2,
    title: "தூய்மையான உற்பத்தி",
    text: "தரமான பொருளாக நேரடி விவசாயி விற்பனை",
  },
  {
    icon: Truck,
    title: "மொத்த விற்பனை & டெலிவரி",
    text: "நேரடி விவசாயி விற்பனை — இடைத்தரகர் இல்லை",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold tracking-[0.2em] text-teal uppercase">
            சிறப்பம்சங்கள்
          </span>
          <h2 className="mt-2 text-3xl font-black text-teal-deep sm:text-4xl">
            எங்கள் உப்பின் சிறப்பு அம்சங்கள்
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-sand bg-sand-light p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-deep text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-teal-deep">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
