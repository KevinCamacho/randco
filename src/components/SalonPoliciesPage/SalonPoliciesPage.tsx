import React, { FC } from 'react';
import './SalonPoliciesPage.scss';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import hero from '../../images/AboutUsPage/hero.jpg';
import { salonPolicies } from '../../data';

const SalonPoliciesPage: FC = () => {
    return (
        <Container id="salonPoliciesPage-container" fluid="md" className="route-root" style={{ textAlign: 'center' }}>
            <LazyLoadImage id="salonPoliciesPage_mainImage" src={hero} alt="Raquel & Company stylists doing each other's hair" effect="blur" />
            <Row style={{ marginTop: '17px' }}>
                <h1 id="salonPoliciesPage-title" className="page-heading">{salonPolicies.title}</h1>
            </Row>
            {salonPolicies.sections.map(section => (
                <Row key={section.title} style={{ marginTop: '17px', textAlign: 'left' }}>
                    <div className="policy-section">
                        <h2 className="policy-title page-heading">{section.title}</h2>
                        <div className="policy-content">{section.content.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}</div>
                    </div>
                </Row>
            ))}
        </Container>
    )
};

export default SalonPoliciesPage;
