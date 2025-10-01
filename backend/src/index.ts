import express from "express";
import jwt  from "jsonwebtoken"
import { UserModel,ContentModel, LinkModel } from "./db.js";
import {SECRET} from "./config.js"
import { userMiddleware } from "./middleware.js";
import { random } from "./utils.js";
import cors from "cors";


const app=express();  
app.use(express.json());
app.use(cors());


app.post("/api/v1/signup",async(req,res)=>{
    // todo: zod , password hash
    const username=req.body.username;
    const password=req.body.password;

   try{
     await UserModel.create({
        username:username,
        password:password
    })
    res.json({
        message:"user signed up"
    })
   }catch(e){
     res.status(411).json(
        {message:"user already exists"}
     )
   }
})

app.post("/api/v1/signin",async(req,res)=>{
    const username=req.body.username;
    const password=req.body.password;

    const existinguser= await UserModel.findOne({
        username,password
    })

    if(existinguser){
        const token=jwt.sign({id:existinguser._id},SECRET);
        res.json({
            token:token,

        })
    }else{
        res.json({
            message:"user not found"
        })

    }
})
// create content
// app.post("/api/v1/createcontent",userMiddleware,async(req,res)=>{
//     const link=req.body.link;
//     const type=req.body.type;
//     const title=req.body.title;
//     await ContentModel.create({
//         link,
//         type,
//         title,
//         // @ts-ignore
//         userId: req.userId,
//         tags:[]
//     })
//     return res.json({
//         message:"updated successfully"
//     })
// })
app.post("/api/v1/createcontent", userMiddleware, async(req, res) => {
  try {
    const { link, type, title } = req.body;
    
    // Validation
    if (!title?.trim()) {
      return res.status(400).json({
        message: "Title is required"
      });
    }
    
    if (!link?.trim()) {
      return res.status(400).json({
        message: "Link is required"
      });
    }
    
    if (!type) {
      return res.status(400).json({
        message: "Type is required"
      });
    }
    
    const content = await ContentModel.create({
      link: link.trim(),
      type,
      title: title.trim(),
    //   @ts-ignore
      userId: req.userId,
      tags: []
    });
    
    res.status(201).json({
      message: "Content created successfully",
      content
    });
    
  } catch (error) {
    console.error("Error creating content:", error);
    res.status(500).json({
      message: "Internal server error"
    });
  }
});

// Add this endpoint after the signin endpoint
app.get("/api/v1/me", userMiddleware, async(req, res) => {
  try {
    // @ts-ignore
    const user = await UserModel.findById(req.userId).select('username');
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.json({
      user: {
        id: user._id,
        username: user.username
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


app.get("/api/v1/content",userMiddleware,async(req,res)=>{
    // @ts-ignore
    const userId=req.userId;
    const content=await ContentModel.find({
        userId:userId
    }).populate("userId","username")
    res.json({
        content
    })

})

app.delete("/api/v1/content",userMiddleware,async(req,res)=>{
    const contentId=req.body.contentId;

   const result= await ContentModel.deleteMany({
        _id:contentId,
        // @ts-ignore
         userId:req.userId
    })
   
    res.json({
        message:"deleted"
    })
})


app.post("/api/v1/brain/share",userMiddleware,async(req,res)=>{
    const share=req.body.share;
    if(share){
        const hash=random(10);
        await LinkModel.create({
            // @ts-ignore
            userId:req.userId,
            hash:hash
            
        })
        res.json({
            message:"/share/"+hash
        })
    }else{
        await LinkModel.deleteOne({
            // @ts-ignore
            userId:req.userId
            
        })
        res.json({
                    message:"removed link"
             })
    }
    
})

app.get("/api/v1/brain/:shareLink",async(req,res)=>{
    const hash=req.params.shareLink;
   
    const link=await LinkModel.findOne({
        hash
    });
  
    if(!link){
        res.status(411).json({
            message:"sorry incorrect input"
        })
        return;
    }
    const content=await ContentModel.find({
        userId:link.userId
    })
    const user= await UserModel.findOne({
        _id:link.userId
    })
    console.log(user);
    if(!user){
          res.status(411).json({
            message:"user not found"
        })
        return;
    }
    res.json({
        username :user.username,
        content:content
    })

})

app.listen(3000);