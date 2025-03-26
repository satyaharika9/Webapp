const { createLogger, format, transports } = require('winston');
const { timestamp, errors, printf, combine } = format;
const fs = require('fs');
const path = require('path');


let logFilePath = '/var/log/webapp.log';

try {
    if (!fs.existsSync(logFilePath)) {
        fs.writeFileSync(logFilePath, '', { flag: 'a' });
    }
} catch (err) {
    logFilePath = path.join(__dirname, '../fallback.log');
    if (!fs.existsSync(logFilePath)) {
        fs.writeFileSync(logFilePath, '', { flag: 'a' });
    }
}

// JSON-style log 
const jsonLogFormat = printf(({ timestamp, level, message, stack }) => {
    return JSON.stringify({
        timestamp,
        level: level.toUpperCase(),
        message: stack || message
    });
});

// Winston logger configuration
const logger = createLogger({
    level: 'info',
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        errors({ stack: true }),
        jsonLogFormat
    ),
    transports: [
        new transports.File({ filename: logFilePath })
    ],
    exitOnError: false
});

module.exports = logger;
