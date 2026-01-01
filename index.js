// npm init -y
// npm i express
// npm i ejs
// create public (html , css , js)
// views (.ejs)

const express = require("express");                             //1
const app = express();                                          //2
const path = require("path");                                   //3
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override"); 

const port = 8080 ;                                             //4

app.use(express.urlencoded({extended:true}));                    //8
app.use(methodOverride('_method'));

app.set("view engine" , "ejs")                                  //7
app.set("views" , path.join(__dirname , "/views"));

app.use(express.static(path.join(__dirname , "/public")));      //9

app.get("/" , (req,res)=>{                                      //6
    res.send("This is Home Page");
})

app.get("/posts" , (req,res)=>{                                 //11
    res.render("index.ejs" , {posts});
})

app.get("/posts/new" , (req,res)=>{                                 //12
    res.render("new.ejs", {posts});
})

app.post("/posts" , (req,res)=>{                                //13
    let{username , content} = req.body;
    let id = uuidv4() ;
    posts.push({id , username , content});
    res.redirect("/posts");
})

app.get("/posts/:id" , (req,res)=>{                             //14
    let {id} = req.params ;
    let post = posts.find((p)=> id === p.id) ;
    res.render("show.ejs" , {post}) ; 
})

app.get("/posts/:id/edit" , (req,res)=>{                             //14
    let {id} = req.params ;
    let post = posts.find((p)=> id === p.id) ;
    res.render("edit.ejs" , {post}) ; 
})

app.patch("/posts/:id" , (req,res)=>{                             //14
    let {id} = req.params ;
    let newContent = req.body.content ;
    let post = posts.find((p)=> id === p.id) ;
    post.content = newContent ; 
    res.redirect("/posts");
})

app.delete("/posts/:id" , (req,res)=>{                             //14
    let {id} = req.params ;
    posts = posts.filter((p)=> id !== p.id) ;
    res.redirect("/posts");
})

let posts = [                                                   //10 (database)
    {   
        id : uuidv4(),
        username : "@Sujalkalamkar",
        content : "I love cricket " 
    },
    {   
        id : uuidv4(),
        username :" @phipolikalamkar",
        content : "I love Bharatnatyam" 
    },
    {   
        id : uuidv4(),
        username :" @aapnacollege",
        content : "I love Teaching "
    }
];

app.listen(port , (req,res)=>{                                  //5
    console.log(`Lisening on port : ${port}`);
});