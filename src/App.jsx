import React from 'react';
import EventDemo from './components/EventDemo';
import FormDemo from './components/FormDemo';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Praktik 5: Event & Form Handling</h1>

      <div className="demo-container">
        <div className="demo-box">
          <EventDemo />
        </div>

        <div className="demo-box">
          <FormDemo />
        </div>
      </div>
    </div>
  );
}

export default App;
