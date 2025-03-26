import { createLogger, format, transports } from 'winston';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

// JSON-style logging format
const jsonLogFormat = format.printf(({ timestamp, level, message, stack }) => {
  return JSON.stringify({
    timestamp,
    level: level.toUpperCase(),
    message: stack || message
  });
});

// Winston logger
const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.errors({ stack: true }),
    jsonLogFormat
  ),
  transports: [
    new transports.File({ filename: logFilePath })
  ],
  exitOnError: false
});

export default logger;
