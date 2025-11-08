const elbox = document.querySelector(".box")
 async function users() {
  
const request = await fetch('https://jsonplaceholder.typicode.com/users')
const data = await request.json()

data.forEach(el => {
  const html = 
 ` <article>
        <h4>Name: ${el.userId}</h4>
        <p>title: ${el.title}</p>
        <p>Email: ${el.body}</p>
        <p>City: ${el.phone}</p>
        <p><a href="https://${el.website}" target="_blank">${el.website}</a></p>
      </article>`
  
elbox.insertAdjacentHTML("beforeend", html)
});

 }


 users()