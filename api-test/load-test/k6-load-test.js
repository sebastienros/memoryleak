import http from 'k6/http';
import {sleep} from 'k6';

export const options = {
    vus: 5000,
    duration: '10s',
};

export default function() {
    http.get('https://localhost:5001/api/bigstring');
    sleep(1);
}