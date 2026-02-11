import { useState } from 'react';

function SignupForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas!');
            return;
        }
        if (name === '' || email === '' || password === '') {
            setError('Tous les champs doivent être remplis!');
            return;
        }
        console.log('Inscription réussie!');
        console.log('Nom:', name);
        console.log('Email:', email);
        console.log('Mot de passe:', password);

        setError('');
        alert('Inscription réussie! (Vérifiez la console)');
    };

    const isFormValid = name !== '' &&
        email !== '' &&
        password !== '' &&
        confirmPassword !== '' &&
        password === confirmPassword;

    return (
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <h3>Formulaire d'Inscription</h3>

            <div style={{ marginBottom: '10px' }}>
                <label>Nom:</label><br />
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            <div style={{ marginBottom: '10px' }}>
                <label>Email:</label><br />
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            <div style={{ marginBottom: '10px' }}>
                <label>Mot de passe:</label><br />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="******"
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            <div style={{ marginBottom: '10px' }}>
                <label>Confirmer le mot de passe:</label><br />
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="******"
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            {error && <p style={{ color: 'red' }}>⚠️ {error}</p>}

            <button
                onClick={handleSubmit}
                disabled={!isFormValid}
                style={{
                    width: '100%',
                    padding: '10px',
                    opacity: isFormValid ? 1 : 0.5,
                    cursor: isFormValid ? 'pointer' : 'not-allowed'
                }}
            >
                S'inscrire
            </button>
        </div>
    );
}

export default SignupForm;