import React from 'react';
import { Row } from 'react-bootstrap';

import './index.css';

import Header from '../Header';

const DefaultLayout = ({ children }) => {
    return (
        <>
            <Row style={{ margin: '0px', height: '100px' }}>
                <Header />
            </Row>
            <Row className="body mx-3">{children}</Row>
        </>
    );
};

export default DefaultLayout;
