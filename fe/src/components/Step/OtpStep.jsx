import { useState, useEffect, useContext } from 'react';
import { Button } from 'react-bootstrap';
import loginUser from '../../context/action/loginUser';
import axiosInstance from '../../helpers/axiosInstance';
import CountdownTimer from '../CountDown';
import OtpBox from '../OtpBox';
import { useNavigate } from 'react-router-dom';
import { GlobalContext } from '../../context/Provider';

const OtpStep = ({ page, setPage, isLast, email, fromRegister }) => {
    const [otp, setOtp] = useState('');
    const [isEstimated, setIsEstimated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isFull, setIsFull] = useState(false);
    const onOtpChange = (otp) => {
        setOtp(otp);
    };
    const navigate = useNavigate();
    const {
        authDispatch,
        authState: { err, loading },
    } = useContext(GlobalContext);
    const handleOnNext = async () => {
        setIsLoading(true);
        if (fromRegister) {
            axiosInstance.post(`/api/verify/otp`, { email, otp }).then(() => {
                setPage(page + 1);
            });
        } else {
            loginUser(2, email, otp, navigate)(authDispatch);
            console.log(err);
        }
        setIsLoading(false);
    };
    const handleResendOtp = () => {
        setIsLoading(true);
        axiosInstance.post(`/api/generate/otp`, { email });
        setIsLoading(false);
        setIsEstimated(false);
    };
    useEffect(() => {
        if (otp.length === 6) {
            setIsFull(true);
        }
    }, [otp]);

    return (
        <div className="align-items-center justify-content-center">
            <div className="mx-auto">
                Mã OTP của bạn đã được gửi đến email của bạn
                <span style={{ color: '#0d6efd' }}> {email}</span> . Vui lòng nhập mã để tiếp tục.
            </div>
            <OtpBox valueLength={6} otp={otp} onChange={onOtpChange} />
            {isEstimated ? (
                <Button onClick={handleResendOtp}>Resend OTP</Button>
            ) : (
                <CountdownTimer minutes={2} seconds={30} handleSetIsEstimated={setIsEstimated} />
            )}
            {err && <div className="text-danger">{err.message}</div>}
            {
                <Button
                    className={`m-3 mb-5 mx-5 ${page === 0 && 'disabled'}`}
                    onClick={() => {
                        setPage(page - 1);
                    }}
                >
                    Trước
                </Button>
            }
            <Button className={'mt-3 mb-5 mx-5 ml-1'} onClick={handleOnNext} disabled={!isFull || loading || isLoading}>
                Tiếp
            </Button>
        </div>
    );
};

export default OtpStep;
