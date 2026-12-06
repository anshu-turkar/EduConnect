const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express=require('express')
const mongoose=require('mongoose')
const session=require('express-session')
const MongoDBStore=require('connect-mongodb-session')(session)
const path=require('path')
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
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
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
const productRoutes=require('./routes/productRoutes')
const orderRoutes=require('./routes/orderRoutes')
const roomRoutes=require('./routes/roomRoutes')
const tiffinRoutes=require('./routes/tiffinRoutes')

app.use('/api/user',userRoutes)
app.use('/api/products',productRoutes)
app.use('/api/orders',orderRoutes)
app.use('/api/rooms',roomRoutes)
app.use('/api/tiffins',tiffinRoutes)

app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API endpoint not found.' });
});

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