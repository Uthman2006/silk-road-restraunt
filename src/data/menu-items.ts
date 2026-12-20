export type MenuItem = {
  name: string;
  category: string;
  price: number;
  prepMinutes: number;
};

// These prototype values are fictional and must not be treated as the restaurant menu.
export const menuItems: MenuItem[] = [
  { name: "Plov", category: "Main dishes", price: 55000, prepMinutes: 60 },
  { name: "Manti", category: "Main dishes", price: 42000, prepMinutes: 45 },
  { name: "Shashlik", category: "Main dishes", price: 58000, prepMinutes: 35 },
  { name: "Lagman", category: "Main dishes", price: 48000, prepMinutes: 40 },
  { name: "Achichuk salad", category: "Salads", price: 18000, prepMinutes: 10 },
  { name: "Samsa", category: "Pastries", price: 15000, prepMinutes: 25 },
];

// Presentation labels stay outside MenuItem, which follows the class diagram.
export const dishPhotoPlaceholderLabels: Record<string, string> = {
  plov: "Fictional Plov sample photo placeholder",
  manti: "Fictional Manti sample photo placeholder",
  shashlik: "Fictional Shashlik sample photo placeholder",
  lagman: "Fictional Lagman sample photo placeholder",
  "achichuk-salad": "Fictional Achichuk salad sample photo placeholder",
  samsa: "Fictional Samsa sample photo placeholder",
};

export type PortionVariant = {
  label: string;
  menuItem: MenuItem;
};

// Each portion is its own MenuItem, so OrderItem can keep its existing model.
export const portionVariantsByDishSlug: Record<string, PortionVariant[]> = {
  plov: [
    { label: "Regular", menuItem: { name: "Plov — Regular", category: "Main dishes", price: 55000, prepMinutes: 60 } },
    { label: "Large", menuItem: { name: "Plov — Large", category: "Main dishes", price: 80000, prepMinutes: 60 } },
  ],
  manti: [
    { label: "Regular", menuItem: { name: "Manti — Regular", category: "Main dishes", price: 42000, prepMinutes: 45 } },
    { label: "Large", menuItem: { name: "Manti — Large", category: "Main dishes", price: 62000, prepMinutes: 45 } },
  ],
  shashlik: [
    { label: "Regular", menuItem: { name: "Shashlik — Regular", category: "Main dishes", price: 58000, prepMinutes: 35 } },
    { label: "Large", menuItem: { name: "Shashlik — Large", category: "Main dishes", price: 85000, prepMinutes: 35 } },
  ],
  lagman: [
    { label: "Regular", menuItem: { name: "Lagman — Regular", category: "Main dishes", price: 48000, prepMinutes: 40 } },
    { label: "Large", menuItem: { name: "Lagman — Large", category: "Main dishes", price: 70000, prepMinutes: 40 } },
  ],
  "achichuk-salad": [
    { label: "Regular", menuItem: { name: "Achichuk salad — Regular", category: "Salads", price: 18000, prepMinutes: 10 } },
    { label: "Large", menuItem: { name: "Achichuk salad — Large", category: "Salads", price: 26000, prepMinutes: 10 } },
  ],
  samsa: [
    { label: "Regular", menuItem: { name: "Samsa — Regular", category: "Pastries", price: 15000, prepMinutes: 25 } },
    { label: "Large", menuItem: { name: "Samsa — Large", category: "Pastries", price: 22000, prepMinutes: 25 } },
  ],
};

export type PortionPresentation = {
  dishName: string;
  portionLabel: string;
  photoLabel: string;
};

export const portionPresentationByMenuItemName: Record<string, PortionPresentation> =
  Object.fromEntries(
    Object.entries(portionVariantsByDishSlug).flatMap(([slug, variants]) => {
      const dishName = menuItems.find((item) => getMenuItemSlug(item.name) === slug)?.name ?? slug;
      return variants.map((variant) => [
        variant.menuItem.name,
        {
          dishName,
          portionLabel: variant.label,
          photoLabel: dishPhotoPlaceholderLabels[slug],
        },
      ]);
    }),
  );

export function getMenuItemSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getMenuItemBySlug(slug: string | undefined): MenuItem | undefined {
  if (!slug) return undefined;
  return menuItems.find((item) => getMenuItemSlug(item.name) === slug);
}

export function getPortionVariants(slug: string | undefined): PortionVariant[] {
  return slug ? portionVariantsByDishSlug[slug] ?? [] : [];
}

export function formatPrice(price: number): string {
  return `${new Intl.NumberFormat("en-US").format(price)} UZS`;
}
