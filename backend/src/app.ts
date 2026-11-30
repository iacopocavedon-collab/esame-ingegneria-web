import express, {type Express, type Request, type Response} from 'express';
import dispencersRouter from './routes/dispencers-router.ts'
import enclosuresRouter from './routes/enclosures-router.ts'
import eventsRouter from './routes/events-router.ts'
// import userRouter from './routes/user-ruoter.js'

const app: Express = express();
const port: number = 3000;
app.use(express.static('public'));

app.use(enclosuresRouter);
app.use(dispencersRouter);
app.use(eventsRouter);
// app.use(userRouter);



app.use((_req: Request,res: Response) =>{
    res.header('Content-Type', 'text/plain');
    res.status(404).send('Pagina non trovata'); // Error 404 
})

app.listen(port, () => {
    console.log('Server is running on port '+port); 
})