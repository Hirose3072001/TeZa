import { deleteOTP, findOTPWithEmail } from '../services/otp.service.js';
import { compare } from '../utils/hash.js';

export const verifyOTPMiddleware = async (req, res, next) => {
    const { email, otp } = req.body;
    const result = await findOTPWithEmail(email);
    const lastOTP = result.length > 1 ? result[result.length - 1] : result[0];
    if (lastOTP) {
        if (await compare(otp, lastOTP.otp) && email === lastOTP.email) {
            const dOtp = await deleteOTP(email);
            if (dOtp) {
                next();
            }
        } else {
            return res.status(401).json({ code: 401, message: 'OTP invalid' });
        }
    } else {
        return res.status(404).json({ code: 404, message: 'OTP expired' });
    }
}