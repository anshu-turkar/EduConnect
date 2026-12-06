const User=require('../models/users');
const bcrypt=require('bcryptjs');

const singup=async(req,res)=>{
  try {
    const {name,email,phone,password,terms}=req.body;

    if(!name || !email || !phone || !password || !terms){
        return res.status(400).json({message:'Please fill all fields'});
    }
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialCharacter = /[^A-Za-z0-9\s]/.test(password);

    if(!hasUppercase || !hasSpecialCharacter){
        return res.status(400).json({message:'Password must contain at least one uppercase letter and one special character'});
    }
    if(terms!==true){
        return res.status(400).json({message:'Please accept terms and conditions'});
    }
      const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:'User already exists'});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=await User.create({
            name,
            email,
            phone,
            password:hashedPassword,
            terms
        });
        await newUser.save();
        res.status(201).json({message:'User created successfully',
            user: {
               _id: newUser._id,
               name: newUser.name,
               email: newUser.email,
               phone: newUser.phone
    }});
    } catch (error) {
        res.status(500).json({message:'Error creating user', error});
    }
};

module.exports={singup};