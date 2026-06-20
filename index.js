
const imageUrl = document.getElementById("imageUrl");
const title = document.getElementById("title");
const description = document.getElementById("description");
const postBtn = document.getElementById("postBtn");
const blogContainer = document.getElementById("blogContainer");
const count = document.getElementById("count");

let blogs = [];
let editIndex = null;

postBtn.addEventListener("click", function () {

    const blog = {
        image: imageUrl.value,
        title: title.value,
        description: description.value
    };

    if (
        blog.image === "" ||
        blog.title === "" ||
        blog.description === ""
    ) {
        alert("Fill all fields");
        return;
    }

    if (editIndex === null) {
        blogs.push(blog);
    } else {
        blogs[editIndex] = blog;
        editIndex = null;
        postBtn.innerText = "POST BLOG";
    }

    displayBlogs();

    imageUrl.value = "";
    title.value = "";
    description.value = "";
});

function displayBlogs() {

    blogContainer.innerHTML = "";

    blogs.forEach(function (blog, index) {

        const div = document.createElement("div");

        div.className = "blog";

        div.innerHTML = `
            <h1>${blog.title}</h1>

            <img src="${blog.image}" alt="Blog Image">

            <p>${blog.description}</p>

            <button onclick="editBlog(${index})">
                Edit Blog
            </button>

            <button onclick="deleteBlog(${index})">
                Delete Blog
            </button>

            <hr>
        `;

        blogContainer.appendChild(div);
    });

    count.innerText = blogs.length;
}

function editBlog(index) {

    imageUrl.value = blogs[index].image;
    title.value = blogs[index].title;
    description.value = blogs[index].description;

    editIndex = index;

    postBtn.innerText = "EDIT BLOG";
}

function deleteBlog(index) {

    blogs.splice(index, 1);

    displayBlogs();
}