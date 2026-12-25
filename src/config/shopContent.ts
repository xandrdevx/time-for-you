// Labels for the webshop pages. Products and categories themselves live in `src/data/shopCatalog.json`.
export const SHOP_CONTENT = {
  pageHeading: 'Webshopje',
  productCountLabels: { single: 'product', multiple: 'producten' },
  pricePerUnitLabel: 'stuk',
  stockLabel: 'product(en) in voorraad',
  productDetailsLabel: 'Productdetails',
  // The cart and payment flow (Workers + D1) do not exist yet: until then ordering goes through the contact page
  orderLabel: 'Bestellen',
  backToShopLabel: 'Terug naar het webshopje',
  backToCategoryLabel: 'Terug naar',
};

// Rendered widths (2x the widest displayed size, for sharp rendering on high-density screens)
export const SHOP_IMAGE_WIDTHS = {
  card: 480,
  productDetail: 900,
};
