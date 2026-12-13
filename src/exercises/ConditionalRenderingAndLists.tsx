// Exercise 8 - Product List
/*
export default function ProductAvailability() {
  return (
    <ul className="item-list">
      {products.map((product) => (
        <li key={product.id}>
          <span>{product.name} · {product.price} JOD</span>
          <span className={product.available ? 'available' : 'unavailable'}>
            {product.available ? 'Available' : 'Unavailable'}
          </span>
        </li>
      ))}
    </ul>
  )
}
*/

// Exercise 9 - Product Search
import { useState } from 'react'

export default function ProductSearch() {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const matches = products.filter((product) => product.name.toLowerCase().includes(query))

  return (
    <div>
      <label htmlFor="search">Search by product name</label>
      <input id="search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
      {matches.length === 0 ? (
        <p>No products found</p>
      ) : (
        <ul>
          {matches.map((product) => <li key={product.id}>{product.name}</li>)}
        </ul>
      )}
    </div>
  )
}

type Product = {
  id: number
  name: string
  price: number
  available: boolean
}

const products: Product[] = [
  { id: 1, name: 'Birthday Cake', price: 20, available: true },
  { id: 2, name: 'Balloons', price: 10, available: true },
  { id: 3, name: 'Decoration', price: 50, available: false },
  { id: 4, name: 'Chocolate Cake', price: 25, available: true },
]
