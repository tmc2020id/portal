import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { TmdProductPage } from "@/components/tmd-product-page";
import { findTmdProduct, tmdProductPath, tmdProducts } from "@/data/tmd-products";
import { resolveLocale } from "@/i18n/dictionaries";
import { getOdooProductHref } from "@/lib/odoo";
import { pageMetadata } from "@/lib/seo";

type ProductParams = { params: Promise<{ lang: string; model: string }> };

// Only the models in data/tmd-products.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return tmdProducts.map((product) => ({ model: product.slug }));
}

async function resolveProduct(params: ProductParams["params"]) {
  const { model } = await params;
  const product = findTmdProduct(model);

  if (!product) {
    notFound();
  }

  return product;
}

export async function generateMetadata({ params }: ProductParams): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const product = await resolveProduct(params);
  const text = product.text[locale];

  return pageMetadata({
    locale,
    path: tmdProductPath(product.slug),
    title: text.metaTitle,
    description: `${text.tagline}. ${text.summary}`,
    imageAlt: text.imageAlt,
    image: product.shareImage,
  });
}

export default async function ProductPage({ params }: ProductParams) {
  // Render on request: the build has no Odoo key, so a prerendered page would
  // never show the store link. getOdooProductHref caches the answer for an hour.
  await connection();
  const { locale, dict } = await resolveLocale(params);
  const product = await resolveProduct(params);
  const storeHref = await getOdooProductHref(locale, product.odooId);

  return <TmdProductPage locale={locale} dict={dict} product={product} storeHref={storeHref} />;
}
