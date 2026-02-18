import React from 'react';
import Logo from './assets/images/logo192.png';

export default function Home() {
    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <img src={Logo} alt="Logo" style={{ width: '150px', marginBottom: '20px' }} />
            <h1>Welcome to Home</h1>
            <p>This is a simple home page.</p>
        </div>
    );
}