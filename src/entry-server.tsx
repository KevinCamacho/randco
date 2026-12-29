/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot reloaded */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

// used only at build time by scripts/prerender.js to turn each route into static HTML
export { seoPages, notFoundPage, SITE_URL } from './data';

export const render = (url: string): string => renderToString(
    <React.StrictMode>
        <StaticRouter location={url}>
            <App />
        </StaticRouter>
    </React.StrictMode>
);
