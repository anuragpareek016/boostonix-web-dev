import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { Toaster } from "react-hot-toast";

// import "./standalone/particles-mount.jsx";

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
        <Toaster position="bottom-center" reverseOrder={false} />
    </React.StrictMode>,
);