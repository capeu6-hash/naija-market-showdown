import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartColor = { name: string; code: string };
export type CartItem = { id: string; name: string; selling_price: number; stock: number; image_url: string | null; qty: number; color?: CartColor | null };

/** One cart line per product + colour. */
export const lineKey = (i: { id: string; color?: CartColor | null }) => (i.color ? `${i.id}::${i.color.name}` : i.id);

type Ctx = {
  items: CartItem[];
  add: (p: Omit<CartItem, "qty">) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<Ctx | null>(null);
const KEY = "shoparena_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add: Ctx["add"] = (p) =>
    setItems((prev) => {
      const k = lineKey(p);
      const ex = prev.find((i) => lineKey(i) === k);
      if (ex) return prev.map((i) => (lineKey(i) === k ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i));
      return [...prev, { ...p, qty: 1 }];
    });
  const setQty: Ctx["setQty"] = (id, qty) =>
    setItems((prev) => (qty <= 0 ? prev.filter((i) => lineKey(i) !== id) : prev.map((i) => (lineKey(i) === id ? { ...i, qty: Math.min(qty, i.stock) } : i))));
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.selling_price, 0);
  return <CartContext.Provider value={{ items, add, setQty, clear, count, total }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

export const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");
