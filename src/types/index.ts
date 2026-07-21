export type Category = {
  id: string
  title: string
  step: number
  reviewLabel: string
}

export type Variant = {
  id: string
  name: string
}

export type Product = {
  id: string
  categoryId: string
  title: string
  description?: string
  badge?: string
  price: number
  compareAtPrice?: number
  image: string
  variants?: Variant[]
  isMonthly?: boolean
}

export type InitialStateItem = {
  productId: string
  variantId?: string
  quantity: number
}

export type StoreData = {
  categories: Category[]
  products: Product[]
  initialState: InitialStateItem[]
}

export type SelectedItem = {
  productId: string
  variantId?: string
  quantity: number
}
