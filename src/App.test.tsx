import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { getSeoPage, notFoundPage, seoPages } from './data';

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
        expect(document.querySelectorAll('h1')).toHaveLength(1);
        expect(document.title).toBe(getSeoPage(route)?.title);
    });

    it('has SEO data for exactly the routes above', () => {
        expect(seoPages.map(page => page.path).sort()).toEqual([...routes].sort());
    });

    it('uses the same SEO data with a trailing slash', () => {
        expect(getSeoPage('/services/')).toBe(getSeoPage('/services'));
    });

    it('shows the not found page for unknown URLs', () => {
        render(
            <MemoryRouter initialEntries={['/does-not-exist']}>
                <App />
            </MemoryRouter>,
        );
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(notFoundPage.heading);
        expect(document.title).toBe(notFoundPage.title);
    });
});
