import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
/*Rakshita Goyal: import React from 'react';
Purpose: Imports the React library.
Why: Required to use JSX (JavaScript XML) syntax and build UI components.
Imports the ReactDOM client API from React 18+.
Why: You use this to render your app into the DOM (specifically into the <div id="root"></div> in index.html).
 import App from './app';
Purpose: Imports the root React component of your application.
Why: This is the main component that will be rendered inside the root div.
const root = ReactDOM.createRoot(document.getElementById('root'));
What it does: Finds the <div id="root"></div> in your index.html and creates a React root inside it.
React 18+ way: createRoot is the modern method to start rendering React components.
root.render(<App />);
Purpose: Renders the App component into the root element.

What it does: Displays your full React UI starting from App in the browser.*/