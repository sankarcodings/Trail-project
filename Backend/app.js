
import express from 'express'
import cors from 'cors'
const app = express();

import signupUser from './src/Routes/index.js';

app.use(cors({
    origin : process.env.APPLICATION_URL,
    methods : 'GET,HEAD,PUT,POST,PATCH,DELETE'
}));
app.use(express.json());

app.use('/api' , signupUser)


export default app;