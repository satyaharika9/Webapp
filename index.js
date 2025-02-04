import app from './app.js';
import { connectDb, sequelize } from "./postgresql/postgre.js";
import dotenv from "dotenv";


dotenv.config();

const apport = process.env.APPORT;

(async () =>{

try {
    await connectDb();

        sequelize.sync({alter:true}).then(() => {
        app.listen(apport, () => {
            console.log("Server started")
        });

    })
  
} catch (error) {
    console.log ("application start error",error)
}
})();


 