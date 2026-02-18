import React from 'react'

export const operators = () => {
    const [show, setShow] = useState(false);
  return (
    <div>
        <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
    </div>
  )
}
