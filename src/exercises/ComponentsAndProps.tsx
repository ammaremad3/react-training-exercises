// Exercise 3 - Components
/*
function Header() {
  return <header><h2>Hojoozat Events</h2></header>
}

function MainContent() {
  return <section><p>Find supplies for your next celebration.</p></section>
}

function Footer() {
  return <footer>Hojoozat Events</footer>
}

export default function Components() {
  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>
  )
}
*/

// Exercise 4 - Product Cards
/*
import cakeImage from './images/cake.png'
import balloonsImage from './images/balloons.png'
import decorationImage from './images/decoration.png'

type ProductCardProps = {
  name: string
  price: number
  image: string
  description?: string
}

function ProductCard({ name, price, image, description }: ProductCardProps) {
  return (
    <article className="card">
      <img className="product-image" src={image} alt={name} />
      <h3>{name}</h3>
      <p>{price} JOD</p>
      {description && <p>{description}</p>}
    </article>
  )
}

export default function ProductCards() {
  return (
    <div className="product-grid">
      <ProductCard name="Birthday Cake" price={20} image={cakeImage} description="A frosted cake with candles." />
      <ProductCard name="Balloons" price={10} image={balloonsImage} description="Three colorful party balloons." />
      <ProductCard name="Decoration" price={50} image={decorationImage} />
    </div>
  )
}
*/

// Exercise 5 - Button and Card
import { useState } from 'react'
import type { ReactNode } from 'react'

type ButtonProps = {
  text: string
  onClick: () => void
  disabled?: boolean
}

function Button({ text, onClick, disabled = false }: ButtonProps) {
  return <button type="button" onClick={onClick} disabled={disabled}>{text}</button>
}

type CardProps = {
  children: ReactNode
}

function Card({ children }: CardProps) {
  return <div className="card">{children}</div>
}

export default function ButtonAndCard() {
  const [message, setMessage] = useState('')

  function showGreeting() {
    setMessage('Hello from Hojoozat!')
  }

  function clearGreeting() {
    setMessage('')
  }

  return (
    <Card>
      <div className="actions">
        <Button text="Show greeting" onClick={showGreeting} />
        <Button text="Clear greeting" onClick={clearGreeting} disabled={message === ''} />
      </div>
      <p aria-live="polite">{message}</p>
    </Card>
  )
}
