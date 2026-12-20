require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express=require('express')
const mongoose=require('mongoose')
const session=require('express-session')
const MongoDBStore=require('connect-mongodb-session')(session)
const path=require('path')
const DB_PATH = process.env.MONGO_URI;
const cors=require('cors');


const app=express();
app.set('trust proxy', 1);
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
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: store,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'}
}));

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

app.use(express.static(
  path.join(__dirname, '../frontend/dist')
));

app.get('/{*splat}', (req, res) => {
  res.sendFile(
    path.join(__dirname, '../frontend/dist/index.html')
  );
});

const PORT = process.env.PORT || 3000;
mongoose.connect(DB_PATH)
  .then(()=>{
     app.listen(PORT,()=>{
     console.log(`server running at http://localhost:${PORT}`)
  })
})
  .catch((err)=>{
    console.log("Mongoose connected err",err)
})