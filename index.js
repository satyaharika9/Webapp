import express from "express";
import { connectDb, sequelize } from "./postgresql/postgre.js";
import router from "./routes/healthcheckRoute.js";



const app = express();

app.use(express.json());

app.use("/", router);

const PORT = 3000;

(async () =>{

try {
    await connectDb();
    
    sequelize.sync({alter:true}).then(() => {
        app.listen(PORT, () => {
            console.log("Server started")
        });

    })
   
} catch (error) {
    console.log ("application start error",error)
}
})();


 