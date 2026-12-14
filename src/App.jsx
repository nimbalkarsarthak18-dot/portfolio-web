import React from 'react';
import ThreeScene from './components/ThreeScene';
import Portfolio from './sections/Portfolio';
import './index.css';

export default function App() {
  return (
    <div className="cinematic-site">
      <ThreeScene />
      <div className="film-grain" />
      <Portfolio />
    </div>
  );
}
