const elbox = document.querySelector(".box")
 async function todos() {
  
const request = await fetch('https://jsonplaceholder.typicode.com/todos')
const data = await request.json()

data.forEach(el => {
  const html = 
 ` <article>
        <h4>userId: ${el.userId}</h4>
        <p>id: ${el.id}</p>
        <p>title: ${el.title}</p>
        <p>completed: ${el.completed}</p>
      </article>`
  
elbox.insertAdjacentHTML("beforeend", html)
});

 }


 todos()