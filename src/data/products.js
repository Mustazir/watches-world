import data from "./chronolux-data.json";

export const ALL_PRODUCTS  = data.products;
export const CATEGORIES    = data.categories;
export const BRANDS        = data.brands.map((b) => b.name); // ← extract name only
export const BRAND_OBJECTS = data.brands;                    // ← full objects with logo
export const TESTIMONIALS  = data.testimonials;
export const WHY_CHOOSE_US = data.why_choose_us;
export const HOW_IT_WORKS  = data.how_it_works;
export const SITE_INFO     = data.site;
export const PAYMENT_INFO  = data.payment;
export const FOOTER_LINKS  = data.footer_links;