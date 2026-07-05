import { MapPin } from "lucide-react";

export default function LocationMap() {
  return (
    <section className="bg-sand-light px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold tracking-[0.2em] text-teal uppercase">
            உற்பத்தி இடம்
          </span>
          <h2 className="mt-2 flex items-center justify-center gap-2 text-3xl font-black text-teal-deep sm:text-4xl">
            <MapPin className="h-8 w-8 text-gold" />
            ஆறுமுகநேரி, தமிழ்நாடு
          </h2>
          <p className="mt-3 text-base text-ink">
            கடலருகே உள்ள பாறை கிணறு உப்பு நீர் மூலம்
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl shadow-lg">
          <iframe
            title="Aarumuganeri Location Map"
            src="https://www.google.com/maps?q=Aarumuganeri,+Tamil+Nadu&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
