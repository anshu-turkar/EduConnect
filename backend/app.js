const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express=require('express')
const mongoose=require('mongoose')
const session=require('express-session')
const MongoDBStore=require('connect-mongodb-session')(session)
const DB_PATH="mongodb+srv://anshuturkar03_db_user:Anshuturkar2006@completecoding.mwnr9df.mongodb.net/minor-project?appName=completecoding";
const cors=require('cors');


const app=express();
const store=new MongoDBStore({
  uri: DB_PATH,
  collection: 'sessions'
});
store.on('error', (error) => {
    console.log('MONGODB SESSION STORE ERROR:', error);
});
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(session({
  secret: 'student-marketplace-secret-change-this',
  resave: false,
  saveUninitialized: false,
  store: store,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    secure: false,
    sameSite: 'lax'}
}));

app.get('/',(req,res,nextt)=>{
  res.send('student marketplace backend')
})
const userRoutes=require('./routes/userRoutes')

app.use('/api/user',userRoutes)



const PORT=3000;
mongoose.connect(DB_PATH)
  .then(()=>{
     app.listen(PORT,()=>{
     console.log(`server running at http://localhost:${PORT}`)
  })
})
  .catch((err)=>{
    console.log("Mongoose connected err",err)
})