import React, { useState } from 'react';
import Button from './components/Button';
import './App.css';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="app">
      <h1>React Component Library</h1>
      <div className="demo-section">
        <h2>Button Component Demo</h2>
        <p>Count: {count}</p>
        <div className="button-group">
          <Button onClick={handleClick} variant="primary" size="medium">
            Click Me
          </Button>
          <Button onClick={() => alert('Secondary button!')} variant="secondary" size="medium">
            Secondary
          </Button>
          <Button onClick={() => alert('Outline button!')} variant="outline" size="medium">
            Outline
          </Button>
        </div>
        <div className="button-group">
          <Button onClick={handleClick} variant="primary" size="small">
            Small
          </Button>
          <Button onClick={handleClick} variant="primary" size="large">
            Large
          </Button>
          <Button onClick={handleClick} variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </div>
    </div>
  );
};

export default App;
