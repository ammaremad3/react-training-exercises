// Exercise 12 - Shopping Cart
import { useState } from 'react'
import styles from './ShoppingCart.module.css'

type Product = {
  id: number
  name: string
  price: number
}

type ProductCardProps = {
  product: Product
  onAdd: (product: Product) => void
  added: boolean
}

function ProductCard({ product, onAdd, added }: ProductCardProps) {
  return (
    <article className={styles.row}>
      <h4>{product.name}</h4>
      <span>{product.price} JOD</span>
      <button onClick={() => onAdd(product)} disabled={added} aria-label={'Add ' + product.name}>
        {added ? 'Added' : 'Add'}
      </button>
    </article>
  )
}

type ProductListProps = {
  products: Product[]
  selectedIds: number[]
  onAdd: (product: Product) => void
}

function ProductList({ products, selectedIds, onAdd }: ProductListProps) {
  return (
    <section className={styles.panel}>
      <h3>Products</h3>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} added={selectedIds.includes(product.id)} />
      ))}
    </section>
  )
}

type CartProps = {
  products: Product[]
  onRemove: (id: number) => void
}

function Cart({ products, onRemove }: CartProps) {
  let total = 0
  for (const product of products) {
    total += product.price
  }

  return (
    <section className={styles.panel}>
      <h3>Cart</h3>
      {products.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className={styles.items}>
          {products.map((product) => (
            <li className={styles.row} key={product.id}>
              <span>{product.name}</span>
              <span>{product.price} JOD</span>
              <button onClick={() => onRemove(product.id)} aria-label={'Remove ' + product.name}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <p><strong>Total: {total} JOD</strong></p>
    </section>
  )
}

const products: Product[] = [
  { id: 1, name: 'Birthday Cake', price: 20 },
  { id: 2, name: 'Balloons', price: 10 },
  { id: 3, name: 'Decoration', price: 50 },
]

export default function ShoppingCart() {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])
  const selectedIds = selectedProducts.map((product) => product.id)

  function addProduct(product: Product) {
    setSelectedProducts((currentProducts) => [...currentProducts, product])
  }

  function removeProduct(id: number) {
    setSelectedProducts((currentProducts) => currentProducts.filter((product) => product.id !== id))
  }

  return (
    <div className={styles.layout}>
      <ProductList products={products} selectedIds={selectedIds} onAdd={addProduct} />
      <Cart products={selectedProducts} onRemove={removeProduct} />
    </div>
  )
}
