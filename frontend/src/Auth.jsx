import React, { useState } from 'react';
import axios from 'axios';

const Auth = ({ onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'applicant'
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
            const res = await axios.post(`http://localhost:5000${endpoint}`, formData);

            // Store token
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            setMessage(isLogin ? 'Login successful!' : 'Registration successful!');
            if (onLoginSuccess) onLoginSuccess();
            // Redirect or update state here
        } catch (err) {
            setMessage(err.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="glass-card">
            <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>

            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <div className="input-group">
                        <label className="input-label">Username</label>
                        <input
                            type="text"
                            name="username"
                            className="input-field"
                            placeholder="johndoe"
                            value={formData.username}
                            onChange={handleChange}
                            required={!isLogin}
                        />
                    </div>
                )}

                <div className="input-group">
                    <label className="input-label">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        className="input-field"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="input-label">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="input-field"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {!isLogin && (
                    <div className="input-group">
                        <label className="input-label">I am a...</label>
                        <select
                            name="role"
                            className="input-field"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="applicant">Applicant</option>
                            <option value="judge">Judge</option>
                            <option value="admin">Administrator</option>
                        </select>
                    </div>
                )}

                <button type="submit" className="btn-primary">
                    {isLogin ? 'Sign In' : 'Register'}
                </button>
            </form>

            {message && (
                <p style={{
                    marginTop: '16px',
                    textAlign: 'center',
                    color: message.includes('success') ? '#10b981' : '#ef4444',
                    fontSize: '14px'
                }}>
                    {message}
                </p>
            )}

            <div className="auth-toggle">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <span onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Create one' : 'Sign in'}
                </span>
            </div>
        </div>
    );
};

export default Auth;
