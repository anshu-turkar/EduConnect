const User=require('../models/users');
const bcrypt=require('bcryptjs');



const login=async(req,res)=>{
  try {
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:'Please enter email and password'});
    }
    const user=await User.findOne({email});
    if (!user) {
    return res.status(400).json({
        message: 'Invalid email'
    });
}
    const isMatch=await bcrypt.compare(password,user.password);
   if (!isMatch) {
    return res.status(400).json({
        message: 'Wrong password'
    });
}
   req.session.userId = user._id.toString();

console.log('SESSION BEFORE SAVE:', req.session);

req.session.save((err) => {
    if (err) {
        console.log('SESSION SAVE ERROR:', err);

        return res.status(500).json({
            message: 'Session save failed',
            error: err.message
        });
    }

    console.log('SESSION SAVED SUCCESSFULLY');

    return res.status(200).json({
        message: 'Login successful',
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone
        }
    });
});
  }catch (error) {
        res.status(500).json({
            message: 'Login error',
            error: error.message
        });
    }
};

module.exports={login};