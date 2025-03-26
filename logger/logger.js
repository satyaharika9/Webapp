const { createLogger, format, transports } = require('winston');
const { timestamp, errors, printf, combine, json } = format;
const fs = require('fs');
const path = require('path');


const logFilePath = '/var/log/webapp.log';

//checking file exist
if (!fs.existsSync(logFilePath)) {
    fs.writeFileSync(logFilePath, '', { flag: 'a' });
}

const jsonLogFormat = printf(({ timestamp, level, message, stack }) => {
    return JSON.stringify({
        timestamp,
        level: level.toUpperCase(),
        message: stack || message
    });
});


const logger = createLogger({
    level: 'info', 
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        errors({ stack: true }), 
        jsonLogFormat
    ),
    transports: [
        new transports.File({ filename: logFilePath }),
    ],
    exitOnError: false
});

module.exports = logger;
