import { useState } from 'react';

function Counter2() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div>
            <p>Compteur : {count}</p>
            <button onClick={decrement}>Décrémenter</button>
            <button onClick={increment}>Incrémenter</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Counter2;