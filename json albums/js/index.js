const elbox = document.querySelector(".box")
 async function albums() {
  
const request = await fetch('https://jsonplaceholder.typicode.com/albums')
const data = await request.json()

data.forEach(el => {
  const html = 
 ` <article>
        <h4>userId: ${el.userId}</h4>
        <p>id: ${el.id}</p>
        <p>title: ${el.title}</p>
      </article>`
  
elbox.insertAdjacentHTML("beforeend", html)
});

 }


 albums()