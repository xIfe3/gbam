import type { Metadata } from "next";
import { BentoGrid, BentoTile } from "@/components/brand/bento";
import { CtaBand } from "@/components/brand/cta-band";
import { PageHeader } from "@/components/brand/page-header";
import { getMarketing, headerCta } from "@/lib/marketing";
import { Photo } from "@/components/brand/photo";

/** The description comes from Admin → Content → Marketing pages (today's text until edited). */
export async function generateMetadata(): Promise<Metadata> {
  const fields = await getMarketing("features");
  return { title: "Features", description: fields.seoDescription };
}

/**
 * Each tile's look, by position: the words come from the editable fields, the layout stays
 * here so an edit can't break the grid. Tiles past the end of this list get the plain look.
 */
const TILE_LAYOUT: { tint?: "brand" | "coral"; span?: 2 }[] = [
  { tint: "brand", span: 2 },
  {},
  { tint: "coral" },
  {},
  {},
  { span: 2 },
  { tint: "coral" },
  {},
  {},
  { tint: "brand" },
];

const USE_CASES = [
  {
    name: "Food & drinks",
    src: "/images/home/food-drinks.webp",
    alt: "Suya cooking on a roadside grill",
    text: "Put today's menu on one link. Customers pay before you start cooking.",
  },
  {
    name: "Fashion",
    src: "/images/home/fashion.webp",
    alt: "Stacks of colourful Ankara fabric",
    text: "Share one link instead of sending photos one by one.",
  },
  {
    name: "Beauty",
    src: "/images/home/beauty.webp",
    alt: "A woman smiling as she puts on face cream",
    text: "List products once and let repeat customers reorder whenever they like.",
  },
  {
    name: "Phones & gadgets",
    src: "/images/home/phones-gadgets.webp",
    alt: "A technician repairing a phone under a magnifier",
    text: "Put accessories and gadgets on one page before collecting payment.",
  },
  {
    name: "Cakes & catering",
    src: "/images/home/cakes-catering.webp",
    alt: "A baker in a chef's hat mixing a cake",
    text: "Take payment up front so you can focus on the order.",
  },
  {
    name: "Thrift",
    src: "/images/home/thrift.webp",
    alt: "Clothes and fabrics on display at a market",
    text: "Share available pieces, take payment, and mark orders sent out.",
  },
];

export default async function FeaturesPage() {
  const fields = await getMarketing("features");
  const header = fields.header;
  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        lead={header.lead}
        photo={{
          description: "seller checking orders on her phone at her stall",
          src: header.photoSrc,
          alt: header.photoAlt,
        }}
        cta={headerCta(header, "/signup")}
      />
      <div className="mx-auto max-w-5xl px-4">
        <BentoGrid>
          {fields.tiles.map((tile, index) => {
            let layout: { tint?: "brand" | "coral"; span?: 2 } = {};
            const fixed = TILE_LAYOUT[index];
            if (fixed) {
              layout = fixed;
            }
            return (
              <BentoTile
                key={index}
                eyebrow={tile.eyebrow}
                title={tile.title}
                tint={layout.tint}
                span={layout.span}
              >
                {tile.text}
              </BentoTile>
            );
          })}
        </BentoGrid>
      </div>
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="font-display text-ink text-3xl font-black">Made for the way you sell</h2>
        <p className="text-ink-muted mt-2 max-w-2xl">
          Gbam works for any seller whose customers already order through WhatsApp.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((item) => (
            <article key={item.name} className="rounded-3xl bg-white p-5">
              <Photo
                description={item.name}
                src={item.src}
                alt={item.alt}
                className="h-40 w-full"
              />
              <h3 className="font-display text-ink mt-4 text-xl font-black">{item.name}</h3>
              <p className="text-ink-muted mt-2">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
