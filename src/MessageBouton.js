import { useState } from 'react';

function MessageBouton() {
    const [message, setMessage] = useState('Cliquez sur le bouton');
    const [count, setCount] = useState(0);

    function changerMessage() {
        setMessage('Vous avez cliqué sur le bouton !');
        setCount(count + 1);
    }

    return (
        <div>
            <h2>TP2 - Interaction utilisateur</h2>

            <p>{message}</p>

            <p>Nombre de clics : {count}</p>

            <button onClick={changerMessage}>
                Cliquer
            </button>
        </div>
    );
}

export default MessageBouton;