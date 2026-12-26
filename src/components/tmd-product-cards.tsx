import Image from "next/image";
import Link from "next/link";
import { tmdProductPath, type TmdProduct } from "@/data/tmd-products";
import { localizeHref, type Locale } from "@/i18n/config";
import styles from "./tmd-product-cards.module.css";

type TmdProductCardsProps = {
  locale: Locale;
  title: string;
  body?: string;
  products: TmdProduct[];
};

// Links to the TMD information pages on this site (not to the store).
export function TmdProductCards({ locale, title, body, products }: TmdProductCardsProps) {
  if (!products.length) {
    return null;
  }

  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {body ? <p className={styles.body}>{body}</p> : null}
      <div className={styles.grid}>
        {products.map((product) => {
          const text = product.text[locale];

          return (
            <Link
              key={product.slug}
              className={styles.card}
              href={localizeHref(locale, tmdProductPath(product.slug))}
            >
              <Image
                src={product.image.src}
                alt=""
                width={product.image.width}
                height={product.image.height}
                sizes="(max-width: 720px) 40vw, 240px"
              />
              <div>
                <h3>
                  <bdi>{product.model}</bdi>
                </h3>
                <p>{text.tagline}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
