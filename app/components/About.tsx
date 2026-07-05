import Image from "next/image";
import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-sand-light px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
          <Image
            src="/images/salt-1.jpg"
            alt="சிவராமலிங்கம் உப்பு விவசாயி"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div>
          <span className="text-sm font-bold tracking-[0.2em] text-teal uppercase">
            எங்களைப் பற்றி
          </span>
          <h2 className="mt-2 text-3xl font-black text-teal-deep sm:text-4xl">
            சிவராமலிங்கம் — உப்பு விவசாயி
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink">
            ஆறுமுகநேரியில், கடலருகே உள்ள பாறை கிணற்றில் இருந்து இயற்கையான
            உவர் நீர் எடுக்கப்பட்டு, சூரிய வெப்பத்தால் மட்டுமே தூய உப்பு
            தயாரிக்கப்படுகிறது. ரசாயனங்கள் எதுவும் சேர்க்கப்படாமல், தலைமுறை
            தலைமுறையாக பாரம்பரிய முறையில் இந்த உப்பு தயாரிக்கப்பட்டு
            வருகிறது.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink">
            இடைத்தரகர் இல்லாமல் நேரடியாக விவசாயியிடமிருந்தே தரமான உப்பு
            கிடைக்கும் வகையில், மொத்த விற்பனை மற்றும் டெலிவரி வசதியுடன்
            வழங்கப்படுகிறது.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-light/20 px-4 py-2 text-sm font-bold text-teal-deep">
            <MapPin className="h-4 w-4" />
            ஆறுமுகநேரி, தமிழ்நாடு
          </div>
        </div>
      </div>
    </section>
  );
}
