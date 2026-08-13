let api="https://dummyjson.com/posts"
let container=document.querySelector(".cards")

fetch("https://dummyjson.com/posts")
  .then(res => res.json())
  .then(data => {
    data.posts.forEach(post => {
      container.innerHTML += `
        <div class="card">
          <h2>${post.title}</h2>
          <p>${post.body}</p>

          <div class="info">
            <span>👁 ${post.views} views</span>
            <span>👍 ${post.reactions.likes} likes</span>
            <span>👎 ${post.reactions.dislikes} dislikes</span>
          </div>

          <button>Read More</button>
        </div>
      `;
    });
  });