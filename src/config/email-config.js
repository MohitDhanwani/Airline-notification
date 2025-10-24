const nodemailer = require('nodemailer');
const { GMAIL_APP_PASSWORD, GMAIL_SERVICE_EMAIL } = require('./server-config');

const mailSender = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: GMAIL_SERVICE_EMAIL,
        pass: GMAIL_APP_PASSWORD,
    }
});

module.exports = mailSender; 