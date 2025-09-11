
import express from 'express'
import cors from 'cors'
const app = express();

import signupUser from './src/Routes/index.js';

app.use(cors({
    origin :  [
    "https://emart-frontend-3.vercel.app",
    "https://my-website-ecay.vercel.app"
  ],
    methods : 'GET,HEAD,PUT,POST,PATCH,DELETE'
}));
app.use(express.json());

app.use('/api' , signupUser)


export default app;