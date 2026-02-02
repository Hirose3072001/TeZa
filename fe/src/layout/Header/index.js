import React, { forwardRef, useContext, useState } from 'react';

import { Col, Row, Image, Button } from 'react-bootstrap';

import Avatar from '../../components/Avatar';

import logo from '../../assets/imgs/c_logo.png';
import Search from '../../components/Search';
import HeadlessTippy from '@tippyjs/react/headless';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { GlobalContext } from '../../context/Provider';

const Dropdown = () => {
    const navigate = useNavigate();
    const params = useParams();
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        window.location.reload();
    }
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            margin: '10px',
            padding: '10px',
            borderRadius: '10px',
            backgroundColor: 'white',
            borderColor: '#f1f3f5',
        }}>
            <Link as={Button} to={`/setting/${params.id}`} >Cài đặt</Link>
            <Button onClick={handleLogout} >Đăng xuất</Button>
        </div>
    )
}
const Icon = forwardRef((props, ref) => <Avatar name={props.user.name} image={props.user.image} ref={ref} />)
const Header = () => {
    const { authState: { data } } = useContext(GlobalContext);
    const [user] = useState(data);
    return (
        <Row style={{ padding: '10px' }}>
            <Col xs={3} style={{ height: '100px' }} >
                <Row style={{ height: '100px' }} >
                    <Col xs={3} style={{ height: '100px' }} >
                        <Image src={logo} alt={'logo'} style={{ height: '80px', width: '80px' }} />
                    </Col >
                    <Col xs={9} style={{ height: '100px' }} >
                        <Search />
                    </Col>
                </Row>
            </Col>
            <Col xs={7}></Col>
            <Col xs={2} style={{ height: '100px' }} >
                <HeadlessTippy
                    placement="bottom"
                    interactive
                    trigger="click"
                    delay={200}
                    render={(attrs) => <Dropdown tabIndex="-1" {...attrs} />}
                >
                    <span><Icon user={user} /></span>
                </HeadlessTippy >
            </Col>
        </Row >
    );
};

export default Header;
