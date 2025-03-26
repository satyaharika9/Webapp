import request from 'supertest';
import app from '../app.js';
import { sequelize } from "../postgresql/postgre.js";
import client from '../logger/metrics.js';


beforeAll(async () => {
    

    await sequelize.sync({ alter: true });  
});


describe('HealthCheck API Integration Tests', () => {
    it('should insert a new record and return 200 OK', async () => {
        const response = await request(app).get('/healthz');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({});
        expect(response.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    });

    it('should return 405 when using POST on /healthz', async () => {
        const response = await request(app).post('/healthz');
        expect(response.status).toBe(405);
        expect(response.body).toEqual({});
        expect(response.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    });
    
    it('should return 405 when using PUT on /healthz', async () => {
        const response = await request(app).put('/healthz');
        expect(response.status).toBe(405);
        expect(response.body).toEqual({});
        expect(response.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    });
    
    it('should return 405 when using DELETE on /healthz', async () => {
        const response = await request(app).delete('/healthz');
        expect(response.status).toBe(405);
        expect(response.body).toEqual({});
        expect(response.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    });
    
    it('should return 405 when using PATCH on /healthz', async () => {
        const response = await request(app).patch('/healthz');
        expect(response.status).toBe(405);
        expect(response.body).toEqual({});
        expect(response.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    });
    

    it('should return 400 when the body content has params', async() => {
        const contentLength = await request(app).get('/healthz?param=value')
        expect(contentLength.status).toBe(400);
        expect(contentLength.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");

    });

    it('should return 400 when the body content is not empty', async() => {
        const emptyBody = await request(app).get('/healthz').send({'key':'value'})
        expect(emptyBody.status).toBe(400);
        expect(emptyBody.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    });

    it('should return 400 when the body content is not 0', async() => {
        const bodyLength = await request(app).get('/healthz').set('Content-Length', '10');
        expect(bodyLength.status).toBe(400);
        expect(bodyLength.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
    })

    it('should return 503 serice not found if the database is unavailable', async() =>{
        await sequelize.close();
        const availDatabase = await request(app).get('/healthz')
        expect(availDatabase.status).toBe(503)
        expect(availDatabase.headers["cache-control"]).toBe("no-cache, no-store, must-revalidate");
        
    })
});
    
afterAll(async () => {

    await sequelize.close();  // Close the database connection
    client.close(); 
});

