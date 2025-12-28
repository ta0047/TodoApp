import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { ConnectDB } from './Utils/Connection.js';
import  UserRoute  from './Routes/User.Route.js'
import TaskRoute from './Routes/Task.Route.js'
import NoteRoute from './Routes/Note.Route.js'
const app = express();
dotenv.config();

app.use(cors({ origin: "http://localhost:5173" }));
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.set('view engine', 'ejs')
app.use(express.static('Public'))

app.use('/api/user', UserRoute);
app.use('/api/task', TaskRoute);
app.use('/api/note', NoteRoute);




ConnectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Listineing on port : ${PORT}`);
    })
  })
  .catch(() => {
    console.log("Connection Error")
  })





