const elbox = document.querySelector(".box")
 async function posts() {
  
const request = await fetch('https://jsonplaceholder.typicode.com/posts')
const data = await request.json()

data.forEach(el => {
  const html = 
 ` <article>
        <h4>userId: ${el.userId}</h4>
        <p>id: ${el.id}</p>
        <p>title: ${el.title}</p>
        <p>body: ${el.body}</p>
      </article>`
  
elbox.insertAdjacentHTML("beforeend", html)
});

 }


 posts()