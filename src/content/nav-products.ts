import { products } from "./products";

/** Product links for nav and footer. CRANE stays out of `products` so /crane never renders CloseTheLoop. */
export const navProducts = products.flatMap((product) => {
  const item = { slug: product.slug, name: product.name, href: `/${product.slug}`, tagline: product.tagline };
  if (product.slug !== "anchor") return [item];
  return [item, { slug: "crane", name: "CRANE", href: "/crane", tagline: "Extend the zone." }];
});
