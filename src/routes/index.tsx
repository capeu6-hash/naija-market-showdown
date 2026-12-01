import { createFileRoute } from "@tanstack/react-router";
import { Storefront } from "@/components/Storefront";
import { productsQuery } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShopArena NG — Phones, Laptops, Shoes & Gadgets in Lagos" },
      { name: "description", content: "Shop phones, laptops, shoes, bags, fashion and gadgets in Nigeria with fast Lagos delivery and simple bank transfer payment." },
      { property: "og:title", content: "ShopArena NG — Phones, Laptops, Shoes & Gadgets" },
      { property: "og:description", content: "Quality products, fast Lagos delivery, pay by bank transfer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Storefront,
});

