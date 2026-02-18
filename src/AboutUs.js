import React from 'react';
import video from 'https://youtu.be/oIcP3BOvyeY';

export default function AboutUs() {
    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <img src={require('./assets/images/logo192.png')} alt='Logo image'></img>
            <video src={video}
            width={360} control></video>
            <h1>Who are we?</h1>
            <p>This is a simple about page.</p>
        </div>
    );
}