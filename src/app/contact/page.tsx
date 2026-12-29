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
              <p>No.9, 16th Alley, Hasan-e-Seyf St.</p>
              <p>Shahrak Gharb, Tehran, Iran.</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Postal Code
              </h2>
              <p>1466744341</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Phone Number
              </h2>
              <p>Iran: +98 21 8836 8022</p>
              <p>UAE: +971 4 388 4120</p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                Fax
              </h2>
              <p>+98 21 8836 8023</p>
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
              <p>8:30 A.M. to 6:00 P.M.</p>
              <p className="text-[#8f9592]">Saturday to Wednesday</p>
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
              <p>Studio Architecture Archive</p>
              <p>UI/UX: Minimalist Folio Edition</p>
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
                  href="https://maps.google.com/?q=35.758,51.375"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12px] text-[#4d5854] hover:text-[#e11d2e] transition-colors"
                >
                  googlemaps.
                </a>
                <span className="text-[#8f9592] text-[10px]">/</span>
                <a
                  href="https://maps.apple.com/?ll=35.758,51.375"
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
