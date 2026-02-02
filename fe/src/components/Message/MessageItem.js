import React from 'react';
import { Col, Row } from 'react-bootstrap';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import './index.css';
dayjs.extend(relativeTime);
const MessageItem = ({ mess }) => {
    const isMyMessage = () => {
        if (mess.user.id === "u1") {
          // console.log(mess.user.id);
          return true;
        } else {
          return false;
        }
    };
    // console.log(isMyMessage() ? 'my-message' : 'partner-message');
    return (
        <Row className={isMyMessage() ? 'my-message' : 'partner-message'}>
            <Col>
                <Row>{mess.text}</Row>
                <Row style={{ fontSize: '12px', color: '#a3a0a0' }}>{dayjs(mess.createdAt).fromNow()}</Row>
            </Col>
        </Row>
    );
};

export default MessageItem;
