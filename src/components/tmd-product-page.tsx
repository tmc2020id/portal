import Image from "next/image";
import Link from "next/link";
import {
  productPageLabels,
  tmdProducts,
  type TmdProduct,
} from "@/data/tmd-products";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { whatsappHref } from "@/lib/whatsapp";
import { PortalFooter, PortalNav } from "./portal-nav";
import { TmdProductCards } from "./tmd-product-cards";
import styles from "./tmd-product-page.module.css";

type TmdProductPageProps = {
  locale: Locale;
  dict: Dictionary;
  product: TmdProduct;
  // Null while the product isn't published in the store.
  storeHref: string | null;
};

const PORTS = [1, 2, 3, 4, 5, 6, 7, 8];

// The front of the switch, always left to right like the real one.
function PortDiagram({ isolated, routerLabel }: { isolated: boolean; routerLabel: string }) {
  return (
    <div className={styles.ports} dir="ltr" aria-hidden="true">
      {PORTS.map((port) => (
        <div
          key={port}
          className={`${styles.port} ${port === 1 ? styles.portRouter : ""} ${
            isolated && port > 1 ? styles.portIsolated : ""
          }`}
        >
          <span>{port}</span>
        </div>
      ))}
      <small>{routerLabel}</small>
    </div>
  );
}

export function TmdProductPage({ locale, dict, product, storeHref }: TmdProductPageProps) {
  const labels = productPageLabels[locale];
  const text = product.text[locale];
  const whatsapp = whatsappHref(labels.whatsAppMessage(product.model));
  const others = tmdProducts.filter((item) => item.slug !== product.slug);

  return (
    <div className={styles.pageShell}>
      <PortalNav locale={locale} nav={dict.nav} />

      <main className={styles.main} data-track-placement="product_page">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <Link className={styles.eyebrow} href={localizeHref(locale, "/products")}>
              {labels.eyebrow}
            </Link>
            <h1>
              <bdi>{product.model}</bdi>
              <small>{text.name}</small>
            </h1>
            <p className={styles.tagline}>{text.tagline}</p>
            <p>{text.summary}</p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href={whatsapp} target="_blank" rel="noopener">
                {labels.askWhatsApp}
              </a>
              {storeHref ? (
                <a className={styles.secondaryAction} href={storeHref}>
                  {labels.viewInStore}
                </a>
              ) : null}
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src={product.image.src}
              alt={text.imageAlt}
              width={product.image.width}
              height={product.image.height}
              sizes="(max-width: 1100px) 92vw, 600px"
              priority
            />
          </div>
        </section>

        <section className={styles.section}>
          <ul className={styles.facts}>
            {text.facts.map((fact) => (
              <li key={fact.label}>
                <strong>
                  <bdi>{fact.value}</bdi>
                </strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h2>{labels.setupTitle}</h2>
          <ol className={styles.steps}>
            {labels.setup.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <h2>{labels.vlanTitle}</h2>
          <p className={styles.sectionIntro}>{labels.vlanIntro}</p>
          <div className={styles.modes}>
            {labels.vlanModes.map((mode) => (
              <article key={mode.title} className={styles.mode}>
                <PortDiagram isolated={mode.isolated} routerLabel={labels.routerPort} />
                <h3>{mode.title}</h3>
                <p>{mode.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>{labels.vlanNote}</p>
        </section>

        <section className={styles.section}>
          <h2>{labels.specsTitle}</h2>
          <dl className={styles.specs}>
            {text.specs.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>
                  <bdi>{row.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section}>
          <h2>{labels.supportTitle}</h2>
          <div className={styles.support}>
            {labels.support.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.link ? (
                  <Link href={localizeHref(locale, item.link.href)}>{item.link.label}</Link>
                ) : (
                  <a href={whatsapp} target="_blank" rel="noopener">
                    {labels.askWhatsApp}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <TmdProductCards locale={locale} title={labels.otherTitle} products={others} />
      </main>

      <PortalFooter locale={locale} nav={dict.nav} />
    </div>
  );
}
