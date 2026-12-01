import { createFileRoute } from "@tanstack/react-router";
import { Storefront } from "@/components/Storefront";
import { productsQuery } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Phones & Laptops — ShopArena NG" },
      { name: "description", content: "Browse ShopArena NG products, compare prices and add phones and laptops to your cart." },
      { property: "og:title", content: "Shop Phones & Laptops — ShopArena NG" },
      { property: "og:description", content: "Browse the GoGo Gadget catalog and shop with bank transfer payment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Storefront,
});