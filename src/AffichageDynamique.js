import { useState } from 'react';

function AffichageDynamique() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    function getMessage() {
        if (count === 1) return "Premier clic";
        if (count === 2) return "Deuxième clic";
        if (count === 3) return "Troisième clic";
        return "Cliquez sur le bouton";
    }

    return (
        <div>
            <h2>{getMessage()}</h2>
            <button onClick={handleClick}>Cliquer</button>
        </div>
    );
}

export default AffichageDynamique;