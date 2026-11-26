export type ProductBrandMeta = {
  mark: string;
  wordmark: string;
  lockup: string;
  tileClass: string;
  wordmarkHeight: number;
};

export const PRODUCT_BRANDS: Record<string, ProductBrandMeta> = {
  extuter: {
    mark: "/brands/extuter-mark-light.png",
    wordmark: "/brands/extuter-wordmark-light.png",
    lockup: "/brands/extuter-lockup-light.png",
    tileClass: "product-brand__tile--extuter",
    wordmarkHeight: 22,
  },
  genartml: {
    mark: "/brands/genartml-mark-light.png",
    wordmark: "/brands/genartml-wordmark-light.png",
    lockup: "/brands/genartml-lockup-light.png",
    tileClass: "product-brand__tile--genartml",
    wordmarkHeight: 21,
  },
  evoluter: {
    mark: "/brands/evoluter-mark-light.png",
    wordmark: "/brands/evoluter-wordmark-light.png",
    lockup: "/brands/evoluter-wordmark-light.png",
    tileClass: "product-brand__tile--evoluter",
    wordmarkHeight: 23,
  },
};

export function ProductRowBrand({ slug, name }: { slug: string; name: string }) {
  const brand = PRODUCT_BRANDS[slug];
  if (!brand) return <>{name}</>;

  return (
    <span className="product-brand">
      <span className={`product-brand__tile ${brand.tileClass}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brand.mark} alt="" />
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={brand.wordmark}
        alt={name}
        className="product-brand__wordmark"
        style={{ height: brand.wordmarkHeight }}
      />
      <span className="sr-only">{name}</span>
    </span>
  );
}
