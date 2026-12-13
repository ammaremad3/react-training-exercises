// Exercise 1 - Introduction
/*
export default function Welcome() {
  return <h2>Welcome to Hojoozat</h2>
}
*/

// Exercise 2 - JSX
export default function UserDetails() {
  const name = 'Ahmad'
  const age = 22
  const isEmployed = true

  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Status: {isEmployed ? 'Employed' : 'Unemployed'}</p>
    </div>
  )
}
