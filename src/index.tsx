// // import React from 'react';
// import { createRoot } from 'react-dom/client';
// // import { FluentProvider, webLightTheme } from '@fluentui/react-components';
// // import { ThemeProvider } from './contexts/ThemeContext.tsx'
// import App from './App.tsx';

// const root = createRoot(document.getElementById('root')!);

// root.render(
//   // <FluentProvider theme={webLightTheme}>
//     <ThemeProvider>
//       <App />
//     </ThemeProvider>
//   </FluentProvider>
// );

import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css'
import PowerProvider from './PowerProvider'; // adjust path as needed



const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <PowerProvider>
      <App />
    </PowerProvider>
  </React.StrictMode>

);

// Notify Power Apps that the app is ready
window.parent.postMessage({ message: 'AppReady' }, '*');
