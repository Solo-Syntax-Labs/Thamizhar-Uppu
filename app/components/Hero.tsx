import Image from "next/image";
import { Phone, MessageCircle, ChevronDown } from "lucide-react";

const PHONE_LINK = "tel:+919946589434";
const WHATSAPP_LINK = "https://wa.me/919946589434";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/salt-2.jpg"
        alt="தமிழர் உப்பு உற்பத்தி நிலம்"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-teal-deep/85 via-teal-deep/70 to-teal-deep/90" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
        <span className="mb-4 rounded-full bg-white/10 px-4 py-1 text-sm font-bold tracking-[0.2em] text-teal-light uppercase backdrop-blur-sm">
          தமிழர் உப்பு வியாபாரி — திரு சிவராமலிங்கம்
        </span>
        <h1 className="text-5xl font-black leading-tight text-white drop-shadow-lg sm:text-7xl">
          தமிழர் உப்பு
        </h1>
        <p className="mt-3 text-xl font-bold tracking-[0.2em] text-gold sm:text-2xl">
          THAMIZHAR UPPU
        </p>
        <p className="mt-5 max-w-2xl text-lg font-medium text-sand sm:text-xl">
          இயற்கை முறையில் தயாரிக்கப்பட்ட தூய உப்பு — கடலருகே உள்ள பாறை கிணறு
          உப்பு நீர் மூலம், ஆறுமுகநேரியில் இருந்து நேரடியாக உங்களுக்கு
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={PHONE_LINK}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-base font-black text-teal-deep shadow-lg transition hover:bg-gold-dark"
          >
            <Phone className="h-5 w-5" />
            இப்போது அழைக்கவும்
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#1ebe57]"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/80"
      >
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
}
