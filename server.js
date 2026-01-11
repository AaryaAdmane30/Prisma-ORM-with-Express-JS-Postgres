
import "dotenv"

import e from "express";

const app = e();

const PORT = process.env.PORT || 3000 


app.get("/", (req,res)=> {
    return res.send("Helloooo");

});




//  Routes Files :


import routes from "./routes/index.js";

app.use(routes);




app.use()


app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`))



