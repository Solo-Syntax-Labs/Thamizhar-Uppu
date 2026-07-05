import Image from "next/image";

const PHOTOS = [
  { src: "/images/salt-1.jpg", alt: "உப்பு உற்பத்தி நிலம்" },
  { src: "/images/salt-2.jpg", alt: "இயற்கை உப்பு குவியல்" },
  { src: "/images/poster.png", alt: "தமிழர் உப்பு விளம்பரம்" },
];

export default function Gallery() {
  return (
    <section className="bg-sand px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold tracking-[0.2em] text-teal uppercase">
            புகைப்படங்கள்
          </span>
          <h2 className="mt-2 text-3xl font-black text-teal-deep sm:text-4xl">
            எங்கள் உப்பு தோட்டம்
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-2xl shadow-md ${
                i === 0 ? "sm:col-span-2 sm:row-span-2 aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition duration-300 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
