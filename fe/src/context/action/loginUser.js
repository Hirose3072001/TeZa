import axiosInstance from '../../helpers/axiosInstance';

const loginUser = (type, param1, param2, navigate) => async (dispatch) => {
    dispatch({
        type: 'LOADING',
    })
    if (type === 1) {
        axiosInstance
            .post(`/api/login/password`, { email: param1, password: param2 })
            .then(async (res) => {
                localStorage.setItem('token', res.data.accessToken);
                let userStr = JSON.stringify(res.data.user)
                localStorage.setItem('user', userStr);
                dispatch({
                    type: 'LOGIN_SUCCESS',
                    payload: res.data
                })
                navigate(`/chat/${res.data.user._id}`);
                window.location.reload();
            }).catch((err) => {
                alert(`Error: ${err.response.data.message}`)
                console.log("Log in catch error ");
                dispatch({
                    type: 'LOGIN_FAIL',
                    payload: { type: 1, ...err.response.data }
                });
            })
    } else if (type === 2) {
        axiosInstance
            .post(`/api/login/otp`, { email: param1, otp: param2 })
            .then((res) => {
                localStorage.setItem('token', res.data.accessToken);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                dispatch({
                    type: 'LOGIN_SUCCESS',
                    payload: res.data
                })
                navigate(`/chat/${res.data.user._id}`);
                window.location.reload();
            }).catch((err) => {
                alert(`Error: ${err.response.data.message}`)
                dispatch({
                    type: 'LOGIN_FAIL',
                    payload: { type: 2, ...err.response.data }
                });
            })
    }
}

export default loginUser;