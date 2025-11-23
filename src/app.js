// menu uption
function menu() {
    let menuList = document.getElementById("menu-bar")
    if (menuList.classList.contains("hidden")){
        menuList.classList.remove("hidden")
        document.body.style.overflowY = 'hidden';
        menuList.classList.add("animate-fade-left")
        
    }else{
        menuList.classList.add("hidden")
        document.body.style.overflowY = 'auto';
        menuList.classList.remove("animate-fade-left")
    }
}

// light and dark mode
function lightDark() {
    let bodyEl = document.getElementById("lightDark")
    if(bodyEl.classList.contains("bg-gray-50")){
        bodyEl.classList.remove("bg-gray-50")
        bodyEl.classList.add("bg-gray-800")
        bodyEl.classList.add("text-red-400")
    }else{
        bodyEl.classList.remove("bg-gray-800")
        bodyEl.classList.add("bg-gray-50")
        bodyEl.classList.remove("text-red-400")

    }
}



const openPostBox = document.getElementById("openPostBox");
const postBox = document.getElementById("postBox");

openPostBox.addEventListener("click", () => {
    postBox.classList.toggle("hidden");
    setTimeout(() => {
        postBox.classList.toggle("opacity-0");
    }, 10);
});


let posts = []; // Your posts
let editIndex = null;

// button to add img
let imgURL = "";

document.getElementById("addImageBtn").addEventListener("click", () => {
    imgURL = prompt("Enter Image URL:");
});

//create post
document.getElementById("postBtn").addEventListener("click", () => {
    const text = document.getElementById("postInput").value.trim();
    if (!text) return alert("Write something first!");

    const newPost = {
        text,
        img: imgURL || "",
        date: new Date(),
        likes: 0,
        id: Date.now()
    };

    posts.unshift(newPost);

    document.getElementById("postInput").value = "";
    imgURL = "";
    renderPosts();
});

//render post
function renderPosts() {
    let container = document.getElementById("feed");
    container.innerHTML = "";

    // search engine
    let filtered = filterYourPosts(posts);
    let sorted = sortPosts(filtered, document.getElementById("yourPostSort").value);

    sorted.forEach((post, index) => {
        const article = document.createElement("article");
        article.className =
            "bg-white border border-gray-200 rounded-xl p-4 shadow-sm";

        article.innerHTML = `
            <p class="text-sm text-gray-500">${formatDate(post.date)}</p>
            <p class="mt-3 text-gray-800 text-sm">${post.text}</p>
            ${post.img ? `<img src="${post.img}" class="mt-3 rounded-lg w-full max-w-96 object-cover" />` : ""}

            <div class="flex justify-between items-center mt-4">
                <div class="flex items-center gap-3">
                    <button class="text-xl likeBtn">${post.likes > 0 ? "❤️" : "🤍"}</button>
                    <span class="text-sm text-gray-600 likeCount">${post.likes}</span>
                </div>
                <div class="flex gap-4">
                    <button class="text-sm text-blue-500 hover:underline editBtn">Edit</button>
                    <button class="text-sm text-red-500 hover:underline deleteBtn">Delete</button>
                </div>
            </div>
        `;

        // Like handler 
        article.querySelector(".likeBtn").addEventListener("click", (e) => {
            if (post.likes === 0) {
                post.likes = 1;
                e.target.textContent = "❤️";
            } else {
                post.likes = 0;
                e.target.textContent = "🤍";
            }

            article.querySelector(".likeCount").textContent = post.likes;
        });

        // Delete function
        article.querySelector(".deleteBtn").addEventListener("click", () => {
            posts.splice(index, 1);
            renderPosts();
        });

        // Edit function
        article.querySelector(".editBtn").addEventListener("click", () => {
            openEdit(index);
        });

        container.appendChild(article);
    });
}


// FORMAT DATE
function formatDate(date) {
    return `${date.toDateString()} • ${date.toLocaleTimeString()}`;
}


// EDIT POST POPUP

function openEdit(index) {
    editIndex = index;
    const post = posts[index];

    document.getElementById("editText").value = post.text;
    document.getElementById("editImg").value = post.img;

    document.getElementById("editModal").classList.remove("hidden");
}

function closeEdit() {
    document.getElementById("editModal").classList.add("hidden");
}

function saveEdit() {
    const text = document.getElementById("editText").value.trim();
    const img = document.getElementById("editImg").value.trim();

    posts[editIndex].text = text;
    posts[editIndex].img = img;

    closeEdit();
    renderPosts();
}

// SEARCH + SORT — YOUR POSTS
document.getElementById("yourPostSearch").addEventListener("input", renderPosts);
document.getElementById("yourPostSort").addEventListener("change", renderPosts);

function filterYourPosts(arr) {
    const q = document.getElementById("yourPostSearch").value.toLowerCase();
    return arr.filter(p => p.text.toLowerCase().includes(q));
}

function sortPosts(arr, type) {
    if (type === "latest") return arr.sort((a, b) => b.id - a.id);
    if (type === "oldest") return arr.sort((a, b) => a.id - b.id);
    if (type === "liked") return arr.sort((a, b) => b.likes - a.likes);
    return arr;
}


// PUBLIC FEED — LIKE BUTTONS
function likeFeedPost(id, btn) {
    const article = document.getElementById(id);
    const countSpan = article.querySelector(".likeCount");

    let likes = Number(article.getAttribute("data-likes"));

    if (btn.textContent === "🤍") {
        btn.textContent = "❤️";
        likes++;
    } else {
        btn.textContent = "🤍";
        likes--;
    }

    article.setAttribute("data-likes", likes);
    countSpan.textContent = likes;
}

// PUBLIC FEED — DELETE BUTTON

function removeFeedPost(id) {
    document.getElementById(id).remove();
}


// PUBLIC FEED 

document.getElementById("feedSearch").addEventListener("input", filterPublicFeed);
document.getElementById("feedSort").addEventListener("change", filterPublicFeed);

function filterPublicFeed() {
    const q = document.getElementById("feedSearch").value.toLowerCase();
    const sortType = document.getElementById("feedSort").value;

    let feed = Array.from(document.querySelectorAll("#publicFeed article"));

    // Search
    feed.forEach(post => {
        const text = post.querySelector("p:nth-child(2)").textContent.toLowerCase();
        post.style.display = text.includes(q) ? "block" : "none";
    });

    // Sort
    feed.sort((a, b) => {
        if (sortType === "latest") {
            return new Date(b.dataset.date) - new Date(a.dataset.date);
        }
        if (sortType === "oldest") {
            return new Date(a.dataset.date) - new Date(b.dataset.date);
        }
        if (sortType === "liked") {
            return b.dataset.likes - a.dataset.likes;
        }
    });

    const container = document.getElementById("publicFeed");
    container.innerHTML = "";
    feed.forEach(p => container.appendChild(p));
}
