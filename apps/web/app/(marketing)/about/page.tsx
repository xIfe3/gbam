import type { Metadata } from "next";
import { BentoGrid, BentoTile } from "@/components/brand/bento";
import { CtaBand } from "@/components/brand/cta-band";
import { PageHeader } from "@/components/brand/page-header";
import { getMarketing, headerCta } from "@/lib/marketing";

/** The description comes from Admin → Content → Marketing pages (today's text until edited). */
export async function generateMetadata(): Promise<Metadata> {
  const fields = await getMarketing("about");
  return { title: "About", description: fields.seoDescription };
}

export default async function AboutPage() {
  const fields = await getMarketing("about");
  const header = fields.header;
  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        lead={header.lead}
        photo={{
          description: "small business owner at work with her phone",
          src: header.photoSrc,
          alt: header.photoAlt,
        }}
        cta={headerCta(header, "/signup")}
      />
      <div className="mx-auto max-w-5xl px-4">
        <BentoGrid>
          <BentoTile
            eyebrow="Our mission"
            title="No more chasing payments in the DMs"
            tint="brand"
            span={2}
          >
            A customer messages, you send an account number, they send a screenshot, you check your
            bank app, and then you update them by hand. Our mission is to make selling on WhatsApp
            simple, paid and organised.
          </BentoTile>
          <BentoTile eyebrow="What Gbam changes" title="One link, paid before you pack">
            Customers order from your shop link and pay through Paystack. You see paid orders in one
            dashboard, and WhatsApp updates go out automatically.
          </BentoTile>
          <BentoTile eyebrow="Zephra Studios" title="Built by Zephra Studios">
            Gbam is made by Zephra Studios, a small software studio.
          </BentoTile>
          <BentoTile eyebrow="The team" title="A small team" tint="coral">
            We are a small team and we are still early. If something does not work for your shop,
            tell us at hello@gbam.app and we will listen.
          </BentoTile>
          <BentoTile eyebrow="Where we are going" title="Step by step" span={2}>
            We are building in the open and adding things sellers ask for. Follow our changelog to
            see what is new.
          </BentoTile>
        </BentoGrid>
      </div>
      <CtaBand />
    </>
  );
}
