import React, { useContext, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import { GlobalContext } from '../../context/Provider'

const Setting = () => {
    const { authState: { data } } = useContext(GlobalContext);
    const [user] = useState(data);


    const covertDate = (date) => {
        let a = new Date(date);
        let year = a.getFullYear();
        let month = a.getMonth() + 1;
        let date1 = a.getDate();
        let time = date1 + '/' + month + '/' + year;
        return time;
    }
    return (
        <>
            <Row>
                <Col xs={4} ></Col>
                <Col xs={4} >
                    <div style={{ borderRadius: "20px", borderWidth: '2px', borderColor: '#232425', borderStyle: 'solid', padding: "20px" }}>
                        <div >
                            <img src={user.image} alt={user.name} height="70px" />
                        </div >
                        <div style={{ display: 'flex' }}>
                            <h1 >Name: {data.name}</h1>
                        </div >
                        <div style={{ display: 'flex' }}>
                            <h2 >Date of Birth: {covertDate(data.dob)}</h2>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <h2 >Address: {data.address}</h2>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <h2 >Gender: {data.isMale ? 'Male' : 'Female'}</h2>
                        </div>
                    </div>

                </Col>
                <Col xs={4} ></Col>
            </Row>
        </>
    )
}

export default Setting;