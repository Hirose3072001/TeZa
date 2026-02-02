import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import GlobalStyles from './components/GlobalStyles';
import { BrowserRouter } from 'react-router-dom';
import GlobalProvider from './context/Provider';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <GlobalProvider>
        <BrowserRouter>
            <GlobalStyles>
                <App />
            </GlobalStyles>
        </BrowserRouter>
    </GlobalProvider>,
);
