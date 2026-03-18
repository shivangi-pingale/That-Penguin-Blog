import express from "express";
import ejs from "ejs";
import bodyParser from "body-parser";
import { createPost, getAllPosts, getPostByID, deletePost,updatePost} from "./data/postsStore.js"; 

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended:"true"}));
app.use(express.static("public"));

app.get("/", (req,res)=>{
    const posts = getAllPosts();
    res.render("index.ejs",{posts})
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    const title = req.body.title;
    const author = req.body.author;
    const content = req.body.content;

    createPost({title, author, content});

    res.redirect("/");

});

app.get("/posts/:id",(req,res)=>{
    const id = req.params.id;
    const post = getPostByID(id);
    if(!post){
        res.status(404).render("404.ejs");
    }else{
        res.render("show.ejs",{post});
    }
});

app.get("/posts/:id/edit",(req,res)=>{
    const id = req.params.ed;
    const post = getPostByID(id);
    if(!post){
        res.status(404).render("404.ejs");
    }else{
        res.render("edit.ejs",{post});
    }

});

app.post("/posts/:id",(req,res)=>{
    const id = req.params.id;

    const updatedTitle = req.body.title;
    const updatedAuthor = req.body.author;
    const updatedContent = req.body.content;

    const isUpdated = updatePost(id, {
        title: updatedTitle,
        author: updatedAuthor,
        content: updatedContent
    });

    if (isUpdated) {
        res.redirect(`/posts/${id}`);
    } else {
        res.status(404).render("404.ejs");
    }
})

app.post("/posts/:id/delete",(req,res)=>{
    console.log("DELETE HIT:", req.params.id);
    const isPost = deletePost(req.params.id);
    if(isPost){
        res.redirect("/");
    }else{
        res.status(404).render("404.ejs");
    }
});

app.post("/posts/:id/edit",(req,res)=>{
    const id = req.params.id;
    const post = getPostByID(id);

    if(!post){
        res.status(404).render("404.ejs");
    }else{
        res.render("edit.ejs",{post});
    }
});

app.listen(port, ()=>{
    console.log(`Server is listening on port ${port}.`);
});

