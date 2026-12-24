export type UserRole = "KASIR" | "DAPUR" | "PEMILIK";

export type OrderSource = "WA_AI" | "ON_SITE";

export type DeliveryType = "AMBIL" | "KIRIM";

export type OrderStatus = "PENDING" | "DIPROSES" | "SELESAI" | "DIBATALKAN";

export type PaymentStatus = "BELUM_LUNAS" | "LUNAS";

export type PaymentMethod = "-" | "TUNAI" | "QRIS" | "TRANSFER";

export type OwnerPeriod = "DAILY" | "WEEKLY" | "MONTHLY";

export type CategoryIconKey =
  | "skewer"
  | "flame"
  | "box"
  | "cup"
  | "coffee"
  | "snack"
  | "bowl"
  | "bag"
  | "utensils"
  | "tag"
  | "leaf"
  | "star";

export type CategoryColorKey =
  | "amber"
  | "emerald"
  | "sky"
  | "violet"
  | "rose"
  | "zinc";

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
}

export interface Category {
  id: string;
  name: string;
  icon: CategoryIconKey;
  color: CategoryColorKey;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  step: number;
  available: boolean;
  image?: string;
  internal?: boolean;
  sateQty?: number;
  lontongQty?: number;
}

export interface OrderAddon {
  menuId: string;
  name: string;
  price: number;
  qty: number;
  sateQty?: number;
  lontongQty?: number;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  source: OrderSource;
  pickupTime: string;
  deliveryType: DeliveryType;
  deliveryAddress: string;
  sateQty: number;
  lontongQty: number;
  addons: OrderAddon[];
  notes: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  revisionCount: number;
  updatedAt: string;
}

export type ReceiptBlockKey =
  | "HEADER"
  | "CUSTOMER"
  | "ITEMS"
  | "NOTES"
  | "STATUS"
  | "FOOTER";

export interface PrinterConfig {
  storeName: string;
  storeSubtitle: string;
  storePhone: string;
  footerMessage: string;
  showTime: boolean;
  showSource: boolean;
  showNotes: boolean;
  showCashier: boolean;
  blockOrder: ReceiptBlockKey[];
  paperSize: "58mm" | "80mm";
  connectionType: "BROWSER" | "BLUETOOTH" | "USB";
  printCopies: "1" | "2";
  autoPrint: boolean;
}
