import { FolioFrame } from "@/components/FolioFrame";

export const metadata = {
  title: "Contact — Elyas",
};

const SOCIAL_LINKS = [
  { label: "IG", title: "Instagram", href: "https://instagram.com" },
  { label: "FB", title: "Facebook", href: "https://facebook.com" },
  { label: "YT", title: "YouTube", href: "https://youtube.com" },
  { label: "IN", title: "LinkedIn", href: "https://linkedin.com" },
  { label: "PI", title: "Pinterest", href: "https://pinterest.com" },
];

export default function ContactPage() {
  return (
    <FolioFrame maxWidthClass="max-w-[1100px]">
      <div
        id="contact"
        className="w-full h-full overflow-y-auto nx-scroll flex flex-col justify-between p-6 md:p-10"
      >
        {/* 3 Equal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Column 1: Address & Phones */}
          <div className="space-y-4 text-[13px] leading-[20px]">
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Address
              </h2>
              <p>No. 24, 5th Cypress St., West Quarter</p>
              <p>Unit 3B, Studio District, Lisbon, Portugal</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Postal Code
              </h2>
              <p>1250-148</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Phone Number
              </h2>
              <p>Lisbon: +351 21 555 0194</p>
              <p>London: +44 20 7946 0821</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Fax
              </h2>
              <p>+351 21 555 0195</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                E-mail
              </h2>
              <p>
                <a
                  href="mailto:info@elyas.studio"
                  className="hover:text-[#e11d2e] transition-colors"
                >
                  info@elyas.studio
                </a>
              </p>
              <p>
                <a
                  href="mailto:press@elyas.studio"
                  className="hover:text-[#e11d2e] transition-colors"
                >
                  press@elyas.studio
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Working Hours, Socials, Careers, Credits */}
          <div className="space-y-5 text-[13px] leading-[20px]">
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Working Hours
              </h2>
              <p>9:00 A.M. to 6:30 P.M.</p>
              <p className="text-[#8f9592]">Monday to Friday</p>
            </div>

            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-2">
                Social
              </h2>
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.title}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.title}
                    className="w-[40px] h-[40px] rounded-[4px] bg-[#4d5854] text-white text-[11px] font-semibold tracking-[1px] flex items-center justify-center hover:bg-[#e11d2e] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Careers
              </h2>
              <p>
                To join our studio,{" "}
                <a
                  href="mailto:careers@elyas.studio"
                  className="underline decoration-[#4d585444] hover:text-[#e11d2e] transition-colors"
                >
                  submit your portfolio &amp; cv here.
                </a>
              </p>
            </div>

            <div className="pt-2 space-y-1 text-[11px] text-[#8f9592]">
              <p>Elyas Digital Archive</p>
              <p>Design &amp; Engineering: Elyas Studio</p>
            </div>
          </div>

          {/* Column 3: Monochrome Map with Hover Zoom + Blurred Pill Bar */}
          <div className="w-full">
            <div className="group relative w-full aspect-square overflow-hidden rounded-[4px] bg-[#f4f5f4] border border-[#4d585422]">
              <img
                src="/images/contact-map.png"
                alt="Elyas location map"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 px-3 py-2 rounded-[4px] bg-[#ffffff9e] backdrop-blur-[4px] translate-y-0 opacity-100 md:translate-y-14 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-350">
                <a
                  href="https://maps.google.com/?q=38.7223,-9.1393"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12px] text-[#4d5854] hover:text-[#e11d2e] transition-colors"
                >
                  googlemaps.
                </a>
                <span className="text-[#8f9592] text-[10px]">/</span>
                <a
                  href="https://maps.apple.com/?ll=38.7223,-9.1393"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12px] text-[#4d5854] hover:text-[#e11d2e] transition-colors"
                >
                  maps.
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 text-center text-[12px] text-[#8f9592]">
          © 2026 Elyas Architectural Practice. For licensing &amp; press
          permissions contact{" "}
          <a
            href="mailto:info@elyas.studio"
            className="text-[#4d5854] hover:text-[#e11d2e] transition-colors"
          >
            info@elyas.studio
          </a>
        </div>
      </div>
    </FolioFrame>
  );
}
