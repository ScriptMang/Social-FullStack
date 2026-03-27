import express from 'express'
import Post from '../Models/Post.js'
import {authMiddleware} from '../utils/auth.js'

const router = express.Router()
router.use(authMiddleware)

router.post('/', async (req, res)=>{
    try{
        // Note: our post needs to know what the user it's related to...
        const posts = await Post.create({
            ...req.body,
            author: req.user._id
        })
        // turn the author field from an id into a user doc( incls the username)
        await posts.populate('author', 'username')
        res.status(200).json(posts)
    }catch(err){
        console.log(err)
        res.status(400).json({message: err.message})
    }
})

router.get('/', async (req, res)=>{
    try{
        // get all the posts for the user (you can filter based on logged in user {author: req.user._id})
        const posts = await Post.find({})
                                .sort({createdAt: -1})
                                // turn the author filed from an id into a user doc (incls username)
                                .populate('author', 'username') 
        res.status(200).json(posts)
    }catch(err){
        console.log(err.message)
        res.status(400).json({message: err.message})
    }
})

export default router