import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const routes = [
    '/',
    '/services',
    '/about-us',
    '/meet-the-stylists',
    '/testimonials',
    '/things-to-do',
    '/products',
    '/book-online',
    '/salon-policies',
    '/contact-us',
];

describe('App', () => {
    it.each(routes)('renders %s with the navbar', (route) => {
        render(
            <MemoryRouter initialEntries={[route]}>
                <App />
            </MemoryRouter>,
        );
        expect(screen.getAllByText('Contact Us').length).toBeGreaterThan(0);
        expect(document.querySelector('.route-root')).toBeInTheDocument();
    });
});
