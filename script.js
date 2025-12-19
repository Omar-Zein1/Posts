// let myp=new Promise((res,rej)=>{
//     let isStudent=prompt("Are you a student ?, T/F").toLowerCase();
//     if(isStudent=="t"){
//         let name=prompt("Enter your name:")
//         res(name);
//     }
//     else{
//         rej("You cant enter:")
//     }
// }).then((res)=>{
//     console.log(`Welcome ${res}`)
//     return prompt("enter your age:")
// }).then((age)=>{
//     console.log(`your age is ${age}`)
// }).catch((err)=>{
//     console.error(err);
// }).finally(()=>{
//     console.log("validation done")
// })
// ----------------------------------------------------------------------------------
// let sec=document.querySelector("section");
// fetch("https://dummyjson.com/products")
// .then(res=>res.json())
// .then(data=>{
//     let products=data.products;
//     products.forEach(element => {
//         sec.innerHTML+=`
//             <h2>${element.title}</h2>
//             <img src="${element.thumbnail}">
//         `
//     });

// })
// ------------------------------------------------------------------------------------
let posts=document.querySelector(".posts");
let cat=document.querySelector(".cat");
let search=document.querySelector(".Search-input");
async function init(url) {
    posts.innerHTML=""
    let response =await fetch(url)
    let data=await response.json()
    let postsContent=data.posts   
    postsContent.forEach(element => {
        let tags=element.tags.map(e=>{
            return `<span>#${e}</span>`
        })
        posts.innerHTML+=`
        <div class="post">
            <h2>${element.title}</h2>
            <p>${element.body}</p>
            <div class="tags">
                ${tags.join(" ")}
            </div>
            <div class="reacts">
                <p class="view"><i class="fa-solid fa-eye"></i> ${element.views}</p>
                <p class="like"><i class="fa-solid fa-heart"></i> ${element.reactions.likes}</p>
                <p class="dis"><i class="fa-solid fa-thumbs-down"></i> ${element.reactions.dislikes}</p>
            </div>
        </div>
    `
    });
    
}
init("https://dummyjson.com/posts")
search.addEventListener("input",(e)=>{
    let input=search.value
    init(`https://dummyjson.com/posts/search?q=${input}`)
})

async function tag() {
    let response =await fetch("https://dummyjson.com/posts/tags")
    let data=await response.json()
    cat.innerHTML+=`<span onclick="init('https://dummyjson.com/posts')" class="tag">All</span>`
    data.forEach((e)=>{
        
        cat.innerHTML+=`
            <span onclick="init('${e.url}')" class="tag">#${e.name}</span>
        `
    })
}
tag()