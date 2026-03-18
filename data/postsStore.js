import crypto from 'crypto';

const posts = [];


export function createPost({title, author, content}){
    const uuid = crypto.randomUUID();
    posts.push({uuid, title, author, content});
    console.log(`Title: ${title}\nID: ${uuid}\nAuthor: ${author}\nContent: ${content}`);
}

export function getAllPosts(){
    return posts;
}

export function getPostByID(id){
    return posts.find(post => post.uuid === id);
}

export function deletePost(id){
    const index = posts.indexOf(getPostByID(id));
    if(index ===-1){
        return false;
    }
    posts.splice(index,1);
    return true;
}

export function updatePost(id, updates) {
    const post = getPostByID(id);
    if (!post) return false;

    post.title = updates.title;
    post.author = updates.author;
    post.content = updates.content;

    return true;
}