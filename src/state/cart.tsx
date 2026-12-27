import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, isPurchasable } from '@/lib/catalog'
import { priceWith } from '@/lib/payment'
import type { Product } from '@/types/catalog'

export interface CartLine {
  product: Product
  quantity: number
}

export type PaymentMethod = 'mercadopago' | 'transferencia'

interface CartState {
  lines: CartLine[]
  count: number
  /** Total a precio de lista */
  total: number
  /** Total con el descuento del medio de pago elegido */
  totalToPay: number
  payment: PaymentMethod
  setPayment: (m: PaymentMethod) => void
  isOpen: boolean
  add: (slug: string) => void
  setQuantity: (slug: string, quantity: number) => void
  open: () => void
  close: () => void
  /** Vacía el pedido, una vez que se pagó o se confirmó. */
  clear: () => void
}

const STORAGE_KEY = 'el-moringuero:pedido'
const PAYMENT_KEY = 'el-moringuero:pago'
const CartContext = createContext<CartState | null>(null)

// Solo productos que hoy se pueden comprar: un pedido guardado de otra visita puede traer
// algo que ya no tiene precio o que dejó de venderse.
const vendible = (slug: string) => {
  const p = getProduct(slug)
  return Boolean(p && isPurchasable(p))
}

function readStorage(): Record<string, number> {
  try {
    const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    if (!guardado || typeof guardado !== 'object') return {}
    return Object.fromEntries(
      Object.entries(guardado)
        .map(([slug, n]) => [slug, Math.min(20, Math.floor(Number(n)))] as const)
        .filter(([slug, n]) => n >= 1 && vendible(slug)),
    )
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>(readStorage)
  const [isOpen, setOpen] = useState(false)
  const [payment, setPayment] = useState<PaymentMethod>(() => (localStorage.getItem(PAYMENT_KEY) === 'mercadopago' ? 'mercadopago' : 'transferencia'))

  useEffect(() => {
    localStorage.setItem(PAYMENT_KEY, payment)
  }, [payment])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = useCallback((slug: string) => {
    if (!vendible(slug)) return
    setItems((s) => ({ ...s, [slug]: (s[slug] ?? 0) + 1 }))
    setOpen(true)
  }, [])

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setItems((s) => {
      const next = { ...s }
      if (quantity <= 0) delete next[slug]
      else next[slug] = quantity
      return next
    })
  }, [])

  const clear = useCallback(() => setItems({}), [])

  const value = useMemo<CartState>(() => {
    const lines = Object.entries(items)
      .map(([slug, quantity]) => ({ product: getProduct(slug), quantity }))
      .filter((l): l is CartLine => Boolean(l.product && isPurchasable(l.product)))
    const total = lines.reduce((n, l) => n + l.quantity * (l.product.price ?? 0), 0)
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      total,
      totalToPay: priceWith(total, payment),
      payment,
      setPayment,
      isOpen,
      add,
      setQuantity,
      open: () => setOpen(true),
      close: () => setOpen(false),
      clear,
    }
  }, [items, isOpen, add, setQuantity, payment, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart tiene que usarse dentro de CartProvider')
  return ctx
}
