import { useState } from 'react';

function Formulaire() {
    const [prenom, setPrenom] = useState('');
    const [email, setEmail] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        alert(`Prénom: ${prenom} | Email: ${email}`);
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Inscription</h2>

            <input
                type="text"
                placeholder="Prénom"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
            />

            <br />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br />

            <button type="submit">Envoyer</button>
        </form>
    );
}

export default Formulaire;