import React, { FC } from 'react';
import { getImage } from '../../../util/images';
import './StylistView.scss';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import facebookIcon from '../../../images/socials/fb_logo.png';
import instaIcon from '../../../images/socials/insta_logo.png';
import { IStylist } from '../../../data';

const Stylist: FC<{ stylist: IStylist, index: number }> = ({ stylist, index }) => {

    const stylistImage = getImage('StylistsPage', stylist.image);

    const isEvenStylist = index % 2 === 0;
    return (
        <Row className="stylist-view">
            <Col xs={{ span: 12, order: 'last' }} md={{ span: 6, order: isEvenStylist ? 'first' : 'last' }}>
                <Row className="stylist-name-and-bio">
                    <div>
                        <Row>
                            <Col>
                                <h2 className="person-name stylist-name page-heading">{stylist.name}</h2>
                            </Col>
                            <Col xs="auto">
                                <div className="flexbox-row social-logo-container">
                                    {stylist.facebook && <img className="facebook-logo" src={facebookIcon} alt={`${stylist.name} on Facebook`} onClick={() => window.open(stylist.facebook)} />}
                                    {stylist.instagram && <img style={{ marginLeft: '17px' }} className="insta-logo" src={instaIcon} alt={`${stylist.name} on Instagram`} onClick={() => window.open(stylist.instagram)} />}
                                </div>
                            </Col>
                        </Row>
                        <div className="flavor-text">
                            {stylist.flavorText.split('\n').map(text => <div>{text}</div>)}
                        </div>
                    </div>
                </Row>
            </Col>
            <Col xs={{ span: 12, order: 'first' }} md={{ span: 6, order: isEvenStylist ? 'last' : 'first' }}>
                <LazyLoadImage className="stylist-image" src={stylistImage} alt={`${stylist.name}, hair stylist at Raquel & Company in Montgomery, NY`} style={{ objectPosition: stylist.imagePosition }} effect="blur" />
            </Col>
        </Row>
    )
}

export default Stylist;