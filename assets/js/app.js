var cl = console.log;

// Correct URL
const BASE_URL = `https://jsonplaceholder.typicode.com`;
const POSTS_URL = `${BASE_URL}/posts`;

const postContainer = document.getElementById("postContainer");

const createPostCards = arr => {
    let result = "";

    arr.forEach(post => {
        result += `
        <div class="col-md-4 mb-3" id="${post.id}">
            <div class="card h-100">
                <div class="card-header">
                    <h6 class="m-0">${post.title}</h6>
                </div>
                <div class="card-body">
                    <p class="m-0">${post.body}</p>
                </div>
                <div class="card-footer  d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-primary">Edit</button>
                    <button class="btn btn-sm btn-outline-danger">Remove</button>
                </div>
            </div>
        </div>
        `;
    });

    postContainer.innerHTML = result;
};


// 1️ Create XMLHttpRequest
let xhr = new XMLHttpRequest();

// 2 Configure
xhr.open("GET", POSTS_URL, true);

// 3 Send
xhr.send();

// 4️
//  Response Handle
xhr.onload = function () {

    if (xhr.status >= 200 && xhr.status < 300) {
        let postsArr = JSON.parse(xhr.response);
        createPostCards(postsArr);
    } else {
        cl("Something went wrong");
    }
};