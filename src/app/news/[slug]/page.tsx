import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TaperedDivider } from "@/components/BrandMarks";
import { FolioFrame } from "@/components/FolioFrame";
import { getNewsBySlug, NEWS_ITEMS } from "@/data/news";

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  return {
    title: item ? `${item.title} — Elyas` : "News — Elyas",
  };
}

async function NewsDetailLoader({
  params,
}: {
  params: PageProps<"/news/[slug]">["params"];
}) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <FolioFrame maxWidthClass="max-w-[970px]">
      <div className="w-full h-full flex flex-col md:flex-row overflow-y-auto md:overflow-hidden nx-scroll">
        {/* Left Column: Image + Meta + Back */}
        <div className="w-full md:w-[44%] shrink-0 h-auto md:h-full flex flex-col justify-between p-5 md:overflow-y-auto nx-scroll">
          <div>
            <div className="w-full aspect-[4/3] overflow-hidden rounded-[2px] bg-[#eceeed] mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1 text-[12px]">
              <p className="text-[#4d5854] font-semibold tracking-[1px]">
                {item.category}
              </p>
              <p className="text-[#8f9592]">{item.date}</p>
            </div>
          </div>
          <div className="pt-5">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-[12px] text-[#4d5854] hover:text-[#e11d2e] transition-colors"
            >
              <span aria-hidden="true">←</span> Back
            </Link>
          </div>
        </div>

        <TaperedDivider className="hidden md:block h-full" />

        {/* Right Column: Editorial Copy */}
        <article className="flex-1 md:h-full md:overflow-y-auto nx-scroll p-5 md:p-7">
          <h1 className="text-[22px] md:text-[26px] leading-[32px] text-[#4d5854] font-semibold mb-5">
            {item.title}
          </h1>
          <div className="space-y-4 text-[15px] leading-[23px] text-justify text-[#4d5854]">
            {item.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </article>
      </div>
    </FolioFrame>
  );
}

export default function NewsDetailPage({ params }: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<div className="h-[540px] w-full bg-white" />}>
      <NewsDetailLoader params={params} />
    </Suspense>
  );
}
