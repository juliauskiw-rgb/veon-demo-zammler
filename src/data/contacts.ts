// Real channels only (veon/client.json → company.contacts). No messengers: the list is empty in client.json.
export const SALES_PHONE = { href: "tel:+380673641171", label: "+38 (067) 364-11-71", short: "067 364-11-71" };
export const SALES_EMAIL = { href: "mailto:sales@zammler.com.ua", label: "sales@zammler.com.ua" };
export const OFFICE_PHONE = { href: "tel:+380442336228", label: "+38 (044) 233-62-28" };
export const WAREHOUSE_PHONE = { href: "tel:+380673127262", label: "+38 (067) 312-72-62" };
export const INFO_EMAIL = { href: "mailto:info@zammler.com.ua", label: "info@zammler.com.ua" };
export const PL_PHONE = { href: "tel:+48222994580", label: "+48 (22) 299-45-80" };
export const PL_EMAIL = { href: "mailto:info@zammler.com.pl", label: "info@zammler.com.pl" };
export const CN_PHONE = { href: "tel:+8618967866501", label: "+86 1896 786 6501" };
export const CN_EMAIL = { href: "mailto:china@zammler.com.cn", label: "china@zammler.com.cn" };
export const KZ_EMAIL = { href: "mailto:admin.kz@zammler.kz", label: "admin.kz@zammler.kz" };

export const salesMail = (subject: string) => `${SALES_EMAIL.href}?subject=${encodeURIComponent(subject)}`;

export const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/zammler/" },
  { name: "Instagram", href: "https://www.instagram.com/zammler_group/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCaZcQQ_e7BkNMU-_ocxnkOQ" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/zammler-group" },
];

export const NOTE = "Розділ у розробці";

export const NAV = [
  { n: "01", label: "Послуги", href: "#services" },
  { n: "02", label: "Склади", href: "#infrastructure" },
  { n: "03", label: "Країни", href: "#geography" },
  { n: "04", label: "Сертифікати", href: "#proof" },
  { n: "05", label: "Контакти", href: "#contact" },
];
