
import dotenv from "dotenv";

import app from './app.js'

dotenv.config();

const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 5000;


app.listen(port , () => {
    console.log(`Server Running in ${port}`)
})