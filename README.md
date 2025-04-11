# Assignment-1
Assignment-1 is to create a Health check API which will help us understand if the APIs are working to connect with DataBase

## Installation steps
- First we will have to install npm modules 
  ```bash
   npm init -y 
  ```
- Install Express
  ```bash
  npm i nodemon express
  ```
- To run the server use
   ```bash
  npm start
  ```
- To install Sequelize and database driver and dotenv
   ```bash
  npm install --save sequelize
  ```  
  ```bash
  npm install --save pg pg-hstore dotenv
  ```
## To check the Psql commands :
- \c healthcheck_database
- To check the tables present
- \d  
- To display the contents of table :
- select * from public."HealthChecks";
  
## Postman:
- http://localhost:3000/healthz
  
## Testing the application using Jest and Supertest:
- npm install --save-dev supertest
- For resolving Jest and ESM modules issue :
- npm install --save-dev @babel/core @babel/preset-env babel-jest

## Branch Protection & Status Checks

To ensure code quality and prevent accidental changes, this repository follows branch protection rules and status checks before merging pull requests.

- **Branch Protection**:
  - Direct pushes to `main` are restricted.
  - All changes must go through a pull request (PR).

- **Status Checks**:
  - CI/CD workflows must pass before merging.
  - Ensures stability for status checks.


- **The command used for importing the certificate**:
  - aws acm import-certificate \
    --certificate fileb://demo_harikapanangipalli_me/demo_harikapanangipalli_me.crt \
    --private-key fileb://demo_harikapanangipalli_me/demo.key \
    --certificate-chain fileb://demo_harikapanangipalli_me/demo_harikapanangipalli_me.ca-bundle \
    --region us-east-1 \
    --profile demo 