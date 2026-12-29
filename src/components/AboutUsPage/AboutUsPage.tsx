import React, { FC } from 'react';
import { getImage } from '../../util/images';
import './AboutUsPage.scss';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { LazyLoadImage } from 'react-lazy-load-image-component';

const AboutUsPage: FC<{ isMobile: boolean }> = ({ isMobile }) => {
    const raquelImageName = isMobile ? 'raquel.jpg' : 'raquel.jpg';
    const raquelImage = getImage('AboutUsPage', raquelImageName);
    const heroImageName = isMobile ? 'hero.jpg' : 'hero-desktop.jpg';
    const heroImage = getImage('AboutUsPage', heroImageName);
    const heroAltText = isMobile ? 'Raquel & Company stylists doing each other\'s hair' : 'The Raquel & Company team holding salon gift bags';
    return (
        <Container id="aboutUsPage-container" fluid="md" className="route-root" style={{ textAlign: 'center' }}>
            <LazyLoadImage id="aboutUsPage_mainImage" src={heroImage} alt={heroAltText} effect="blur" />
            <Row style={{ marginTop: '17px' }}>
                <h1 id="aboutUsPage-AboutUsText" className="page-heading">About Us</h1>
            </Row>
            <Row>
                <Col>
                    <div className="horizontal-divider"></div>
                </Col>
            </Row>
            <Row>
                <Col xs={{ span: 12, order: 'last' }} md={{ span: 6, order: 'first' }}>
                    <div style={{ textAlign: 'left' }}>
                        <div id="aboutUsPage-OwnerName" className="person-name">Raquel Araujo</div>
                        <div>Our Founder</div>
                    </div>

                    <div style={{ marginTop: '17px' }}>What started as a one woman show is now a bustling salon with a full team.  Raquel felt like there was a void in the village of Montgomery… She wanted to create an intimate boutique space where great hair and small town community feels collided. We believe in continuing education so that our team is always on the cutting edge of trends, techniques and products. When you sit in any one of our stylists chairs you know you are getting a customized  service and the best products for you hair.</div>
                </Col>
                <Col xs={{ span: 12, order: 'first' }} md={{ span: 6, order: 'last' }}>
                    <LazyLoadImage id="aboutUsPage_manaPicture" src={raquelImage} alt="Raquel Araujo, founder of Raquel & Company" effect="blur" />
                </Col>
            </Row>
        </Container>
    )
};

export default AboutUsPage;