import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct } from '@/lib/catalog'
import type { Product } from '@/types/catalog'

export interface CartLine {
  product: Product
  quantity: number
}

interface CartState {
  lines: CartLine[]
  count: number
  total: number
  isOpen: boolean
  add: (slug: string) => void
  setQuantity: (slug: string, quantity: number) => void
  open: () => void
  close: () => void
}

const STORAGE_KEY = 'el-moringuero:pedido'
const CartContext = createContext<CartState | null>(null)

function readStorage(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>(readStorage)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = useCallback((slug: string) => {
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

  const value = useMemo<CartState>(() => {
    const lines = Object.entries(items)
      .map(([slug, quantity]) => ({ product: getProduct(slug), quantity }))
      .filter((l): l is CartLine => Boolean(l.product))
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      total: lines.reduce((n, l) => n + l.quantity * (l.product.price ?? 0), 0),
      isOpen,
      add,
      setQuantity,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }
  }, [items, isOpen, add, setQuantity])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart tiene que usarse dentro de CartProvider')
  return ctx
}
