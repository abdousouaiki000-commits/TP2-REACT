import { useState, useEffect } from 'react';

function CompteurEffet() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Clics : ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Nombre de clics : {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        +
      </button>

      <button onClick={() => setCount(count - 1)}>
        -
      </button>
    </div>
  );
}

export default CompteurEffet;