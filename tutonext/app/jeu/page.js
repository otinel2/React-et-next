"use client"
import { useState, useEffect, use } from "react"

 function Jeu() {
  const [number, setNumber] = useState(0)

  const increment = () => {
    setNumber(number + 1)
  }

const decrement = () => {
    setNumber(number - 1)
  }

  useEffect(() => {
    console.log("Le nombre a changé:", number)
  }, [number])

  return (
    <>
      <div>{number}</div>
      <button onClick={() => increment()}>Increment</button>
      <button onClick={() => decrement()}>Decrement</button>
    </>
  )
}

export default Jeu