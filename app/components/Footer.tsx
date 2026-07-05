const NAV_LINKS = [
  { href: "#home", label: "முகப்பு" },
  { href: "#about", label: "எங்களைப் பற்றி" },
  { href: "#features", label: "சிறப்பம்சங்கள்" },
  { href: "#products", label: "தயாரிப்புகள்" },
  { href: "#contact", label: "தொடர்பு" },
];

export default function Footer() {
  return (
    <footer className="bg-ink px-4 py-10 text-sand sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-lg font-black text-gold">தமிழர் உப்பு</p>
          <p className="mt-1 text-sm text-sand/80">
            இயற்கை முறையில் தயாரிக்கப்பட்ட தூய உப்பு — ஆறுமுகநேரி, தமிழ்நாடு
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-semibold text-sand/90 transition hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="text-sm text-sand/80">
          <p>📞 99465 89434</p>
          <p className="mt-1">© {new Date().getFullYear()} தமிழர் உப்பு</p>
        </div>
      </div>
    </footer>
  );
}
