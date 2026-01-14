import { useState } from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Link } from 'react-router-dom';

function Signup({ onSwitchToLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSignup = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-container">
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Get Started</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Create your account in seconds</p>

            <form onSubmit={handleSignup} className="auth-form">
                <div className="auth-input-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="you@example.com"
                    />
                </div>
                <div className="auth-input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Min 6 characters"
                    />
                </div>

                {error && <div style={{ color: 'var(--danger)', fontSize: '0.9rem', background: '#fee2e2', padding: '10px', borderRadius: '6px' }}>{error}</div>}

                <button type="submit" className="btn-primary">Create Account</button>
            </form>

            <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Already have an account?{' '}
                <Link to="/" className="btn-link">Log In</Link>
            </p>
        </div>
    );
}

export default Signup;
