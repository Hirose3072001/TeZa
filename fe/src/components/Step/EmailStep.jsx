import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import axiosInstance from '../../helpers/axiosInstance';
import Spiner from '../Spinner';

const EmailStep = ({ page, setPage, isLast, fromRegister, getEmail }) => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState();
    const [error, setError] = useState({ error: false, message: '' });
    const handleSendOtp = async (email) => {
        axiosInstance.post(`/api/generate/otp`, { email });
    };
    const handleOnClick = async () => {
        setIsLoading(true);
        const res = await axiosInstance.post('/api/check/mail', { email }).catch((err) => {
            setIsLoading(false);
            if (fromRegister) {
                setError({ error: true, message: err.response.data.message });
            } else {
                handleSendOtp(email);
                setPage(page + 1);
            }
        });
        if (res.data) {
            if (fromRegister) {
                handleSendOtp(email);
                setPage(page + 1);
            } else {
                setError({ error: true, message: res.data.message });
            }
        }
        setIsLoading(false);
        // setError({ error: false, message: '' });
    };
    return (
        <>
            <div className="input-box m-3 mt-5">
                <Form.Label>
                    <FontAwesomeIcon className="mx-1" icon={faEnvelope} />
                    Email
                </Form.Label>
                <Form.Control
                    autoFocus
                    required
                    type="email"
                    name="email"
                    value={email}
                    placeholder="Email"
                    onChange={(e) => {
                        setError({ error: false, message: '' });
                        getEmail(e.target.value);
                        setEmail(e.target.value);
                    }}
                />
            </div>
            {isLoading && <Spiner />}
            {error.error && <p className="text-danger">{error.message}</p>}
            {
                <Button
                    className={'m-3 mb-5 mx-5'}
                    disabled={page === 0}
                    onClick={() => {
                        setPage(page - 1);
                    }}
                >
                    Trước
                </Button>
            }
            {!isLast && (
                <Button className={'m-3 mb-5 mx-5 ml-1'} onClick={handleOnClick} disabled={!email || error.error}>
                    {'Tiếp'}
                </Button>
            )}
        </>
    );
};

export default EmailStep;
