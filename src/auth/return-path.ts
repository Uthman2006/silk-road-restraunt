export type AuthReturnPath =
  | "/"
  | "/bookings"
  | "/booking-confirmation"
  | "/profile"
  | "/menu/cart"
  | `/menu/cart?${string}`;

export function getReturnPath(value: string | string[] | undefined): AuthReturnPath {
  const path = Array.isArray(value) ? value[0] : value;
  if (
    path === "/bookings" ||
    path === "/booking-confirmation" ||
    path === "/profile" ||
    path === "/menu/cart" ||
    path === "/"
  ) {
    return path;
  }
  if (path?.startsWith("/menu/cart?")) {
    return path as AuthReturnPath;
  }
  return "/";
}
