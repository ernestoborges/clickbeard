import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

        <div className="bg-red-500 text-white p-4 rounded-lg mt-4">
          teste
        </div>
      </section>
    </>
  )
}

export default App
