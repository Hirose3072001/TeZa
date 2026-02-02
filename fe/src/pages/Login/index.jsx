import React, { useContext, useEffect, useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';
import { Tabs, Tab, Button, Form } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

import './index.css';

import OtpStep from '../../components/Step/OtpStep';
import EmailStep from '../../components/Step/EmailStep';
import Spiner from '../../components/Spinner';

import { BASE_URL } from '../../constant';
import { GlobalContext } from '../../context/Provider';
import loginUser from '../../context/action/loginUser';
const Login = ({ socket }) => {
    const navigate = useNavigate();

    const [qrCodeBase64, setQrCodeBase64] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [page, setPage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isExpired, setIsExpired] = useState(false);

    const {
        authDispatch,
        authState: { err, loading },
    } = useContext(GlobalContext);

    const getQR = () => {
        axios.get('https://api.ipify.org/?format=json').then((response) => {
            axios
                .get(
                    `https://geo.ipify.org/api/v2/country?apiKey=at_YTbB9HEoUn56yZ2b2BQBaiDWuR4by&ipAddress=${response.data.ip}`,
                )
                .then((res) => {
                    axios
                        .post(`${BASE_URL}/api/generate/qrcode`, {
                            ip: response.data.ip,
                            location: {
                                country: res.data.location.country,
                                city: res.data.location.region,
                            },
                        })
                        .then((res) => {
                            setQrCodeBase64(res.data.qrcode);
                        });
                });
        });
    };
    useEffect(() => {
        getQR();
        return () => getQR();
    }, []);
    socket.on('expired', () => {
        setIsExpired(true);
    });
    socket.on('verified', ({ name, _id }) => {
        navigate(`/pre/login`, { state: { name, _id } });
    });
    const handleGetNewQRCode = () => {
        setIsLoading(true);
        getQR();
        setIsLoading(false);
        setIsExpired(false);
    };

    const handleLoginWithPassword = () => {
        setIsLoading(true);
        loginUser(1, email, password, navigate)(authDispatch);
    };

    const handleLoginWithOtp = (email, otp) => {
        setIsLoading(true);
        loginUser(2, email, otp, navigate)(authDispatch);
    };

    const steps = [
        <EmailStep
            page={page}
            setPage={setPage}
            isLoading={isLoading}
            isLast={false}
            getEmail={(email) => setEmail(email)}
        />,
        <OtpStep
            page={page}
            setPage={setPage}
            isLast={true}
            email={email}
            onNext={(email, otp) => handleLoginWithOtp(email, otp)}
        />,
    ];

    return (
        <>
            <Tabs fill justify defaultActiveKey="qrcode" className="tabs-content">
                <Tab eventKey="qrcode" title="Với Mã QR">
                    <div className="qrcode">
                        <div className="mt-4">
                            <div className="qrcode__img">
                                {/* {qrCodeBase64 && qrCodeBase64} */}
                                <img src={qrCodeBase64} alt="qr-code" />
                            </div>
                            {isExpired && (
                                <div className="qrcode_expired p-3">
                                    <p>Mã QR hết hạn</p>
                                    <Button onClick={handleGetNewQRCode}>
                                        {isLoading ? <Spiner /> : 'Lấy mã mới'}
                                    </Button>
                                </div>
                            )}
                            <div className="mx-4 mt-3">Quét mã QR để đăng nhập</div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="email" title="Với Email">
                    <div className="input-box m-3 mt-5">
                        <FontAwesomeIcon icon={faEnvelope} />
                        <Form.Control
                            autoFocus
                            type="email"
                            name="email"
                            placeholder="Email"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="input-box m-4">
                        <FontAwesomeIcon icon={faLock} />
                        <Form.Control
                            type="password"
                            name="password"
                            placeholder="Password"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    {err.type === 1 ? <div className="text-danger">{err.message}</div> : <></>}
                    <Button className="m-3 mb-5" onClick={handleLoginWithPassword}>
                        {loading ? <Spiner /> : 'Đăng nhập với mật khẩu'}
                    </Button>
                </Tab>
                <Tab eventKey="otp" title="Với OTP">
                    {steps[page]}
                    <br />
                </Tab>
            </Tabs>
            <div className="line my-3 align-self-center"></div>
            <p className="action-more">
                Bạn chưa có tài khoản?{' '}
                <Button as={Link} to={'/register'} className="mx-2">
                    Đăng ký ngay.
                </Button>
            </p>
        </>
    );
};

export default Login;
