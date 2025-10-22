import { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const date = new Date("April 06 2029");
  date.setDate(date.getDate() + count);
  return (
    <div className="center">
      <div>
        <button onClick={() => setStep( c => c - 1 )}>-</button>
        <span> Step: {step} </span>
        <button onClick={() => setStep( c => c + 1 )}>+</button>
      </div>

      <div>
        <button onClick={() => setCount( c => c - step )}>-</button>
        <span> Count: {count} </span>
        <button onClick={() => setCount( c => c + step )}>+</button>
      </div>

      <p>
        <span>{count === 0 ? "today is " : count > 0 ? `${count} day from today is ` : `${Math.abs(count)} days ago was `}</span>
        <span>{date.toDateString()}</span>
      </p>
    </div>
  )
}

export default Counter
