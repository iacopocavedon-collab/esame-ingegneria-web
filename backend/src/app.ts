import express, {type Express, type Request, type Response} from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth-router.js'
import dispencersRouter from './routes/dispencers-router.js'
import enclosuresRouter from './routes/enclosures-router.js'
import eventsRouter from './routes/events-router.js'
import userRouter from './routes/user-router.js'
import sensorsRouter from './routes/sensors-router.js';

const app: Express = express();
const port: number = 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));

app.use(authRouter);
app.use(userRouter);
app.use(enclosuresRouter);
app.use(dispencersRouter);
app.use(eventsRouter);
app.use(sensorsRouter);





app.use((_req: Request,res: Response) =>{
    res.header('Content-Type', 'text/plain');
    res.status(404).send('Pagina non trovata'); // Error 404 
})

app.listen(port, () => {
    console.log('Server is running on port '+port); 
})