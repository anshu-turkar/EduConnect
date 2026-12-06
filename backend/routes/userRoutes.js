const express=require('express');
const router=express.Router();

const {singup}=require('../controllers/signupControllers')
const {login}=require('../controllers/loginContollers')

const {loginUser, logout, updateUser}=require('../controllers/authController')
const authMiddleware=require('../middleware/authMiddleware')


router.post('/signup',singup)
router.post('/login',login)
router.get('/me',authMiddleware,loginUser)
router.post('/logout',authMiddleware,logout)
router.patch('/me',authMiddleware,updateUser)


module.exports=router;