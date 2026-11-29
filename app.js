import express from 'express';
import dispencersRouter from './routes/dispencers-router.js'
import enclosuresRouter from './routes/enclosures-router.js'
import eventsRouter from './routes/events-router.js'
// import userRouter from './routes/user-ruoter.js'

const app = express();
const port = 3000;
app.use(express.static('public'));

app.use(enclosuresRouter);
app.use(dispencersRouter);
app.use(eventsRouter);
// app.use(userRouter);



app.use((req,res,next) =>{
    res.setHeader('Content-Type', 'text/plain');
    res.status(404).send('Pagina non trovata'); // Error 404 
})

app.listen(port, () => {
    console.log('Server is running on port '+port); 
})