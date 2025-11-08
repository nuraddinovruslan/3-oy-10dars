const elbox = document.querySelector(".box")
 async function photos() {
  
const request = await fetch('https://jsonplaceholder.typicode.com/photos')
const data = await request.json()

data.forEach(el => {
  const html = 
 ` <article>
        <h4>albumId: ${el.albumId}</h4>
        <p>id: ${el.id}</p>
        <p>title: ${el.title}</p>
        <p>url: ${el.url}</p>
        <p>thumbNail: <img src="https://picsum.photos/150/150?random=${el.id}" alt="thumb"></p>
      </article>`
  
elbox.insertAdjacentHTML("beforeend", html)
});

 }


 photos()