import { Phone, MessageCircle, Package } from "lucide-react";

const PHONE = "99465 89434";
const PHONE_LINK = "tel:+919946589434";
const WHATSAPP_LINK = "https://wa.me/919946589434";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-teal-deep to-teal px-4 py-20 text-center sm:px-6"
    >
      <div className="mx-auto max-w-2xl">
        <span className="text-sm font-bold tracking-[0.2em] text-teal-light uppercase">
          தொடர்பு கொள்ளுங்கள்
        </span>
        <h2 className="mt-2 text-3xl font-black text-gold sm:text-4xl">
          சிவராமலிங்கம் — உப்பு விவசாயி
        </h2>
        <p className="mt-4 text-lg text-sand">
          தரமான தமிழர் உப்பை நேரடியாக விவசாயியிடமிருந்து பெற இன்றே தொடர்பு
          கொள்ளுங்கள்.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={PHONE_LINK}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xl font-black text-teal-deep shadow-lg transition hover:bg-sand"
          >
            <Phone className="h-6 w-6" />
            {PHONE}
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#1ebe57]"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp-ல் தொடர்பு கொள்ள
          </a>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm">
          <Package className="h-4 w-4 text-gold" />
          பார்சல் அனுப்பப்படும்
        </div>
      </div>
    </section>
  );
}
