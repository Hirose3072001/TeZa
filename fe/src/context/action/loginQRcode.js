const loginQRcode = (data) => async (dispatch) => {
    localStorage.setItem('token', data.accessToken);
    let userStr = JSON.stringify(data.user)
    localStorage.setItem('user', userStr);
    dispatch({
        type: 'LOGIN_SUCCESS',
        payload: data
    })
}

export default loginQRcode;