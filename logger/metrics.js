import { StatsD } from 'node-statsd';

const client = new StatsD({
    host: 'localhost',
    port: 8125, 
    prefix: 'webapp.'
});

export default client;
