const elbox = document.querySelector(".box")
 async function comments() {
  
const request = await fetch('https://jsonplaceholder.typicode.com/comments')
const data = await request.json()

data.forEach(el => {
  const html = 
 ` <article>
        <h4>postId: ${el.postId}</h4>
        <p>id: ${el.id}</p>
        <p>name: ${el.name}</p>
        <p>email: ${el.body}</p>
        <p>body: ${el.body}</p>
      </article>`
  
elbox.insertAdjacentHTML("beforeend", html)
});

 }


 comments()