# 🚧 Steps project

## 📚 Lecture 068: CHALLENGE #01: Date Counter (v01)

### 1. create React project:
```bash
npm create vite@latest 04-steps
react
javascript
npm
```

### 2. Load this React project:

```bash
npm run dev
```

### 3. Clean/delete unnecessary files:

```
04-data-counter/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   └── Counter.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

### 4. **`Counter`** component:
```jsx
// ./src/components/Counter.jsx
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
```

### 5. **`App`** component:
```jsx
// ./src/App.jsx
import Counter from './component/Counter'
import './App.css'
function App() {
  return (
    <div className="center">
      <Counter />
    </div>
  )
}
export default App
```

# 👨🏾‍💻 Section 06 - State, Event and Forms: Interactive Components

## 📚 Lecture 076: Challenge #02 - Date Counter (V2)

Make some changes:
```jsx
// ./src/components/Counter.jsx
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const date = new Date("April 06 2029");
  date.setDate(date.getDate() + count);

  const handleReset = () => {
    setCount(0);
    setStep(1);
  };
  return (
    <div className="center">
      <div>
        <input type="range" min="0" max="10" value={step} onChange={(e) => setStep(Number(e.target.value))} />
        {/*<button onClick={() => setStep((c) => c - 1)}>-</button>*/}
        <span> Step: {step} </span>
        {/*<button onClick={() => setStep((c) => c + 1)}>+</button>*/}
      </div>

      <div>
        <button onClick={() => setCount((c) => c - step)}>-</button>
        {/*<span> Count: {count} </span>*/}
        <input type="number" value={count} onChange={(e) => setCount(Number(e.target.value))} />
        <button onClick={() => setCount((c) => c + step)}>+</button>
      </div>

      <p>
        <span>
          {count === 0 ? "today is " : count > 0 ? `${count} day from today is ` : `${Math.abs(count)} days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>

      {/* Adding a RESET button */}
      {count !== 0 || step !== 1 ? (
        <div>
          <button onClick={handleReset}>Reset</button>
        </div>
      ) : null}
    </div>
  );
};

export default Counter;
```