async function getLatestPost() {
    const loader = document.querySelector(".loader");
    loader.classList.add("show")
    // const p = await apiRequest.getProducts();
    // console.log(p)
    apiRequest.getProducts()
        .then((response) => {
            loader.classList.remove("show")
            const tbody = document.getElementById("product-body");
            tbody.innerHTML = ""
            for (let [index, product] of response.entries()) {
                let tr = `<tr>
                            <td>${index + 1}</td>
                            <td><img style="display: block" width="30" src="${product.image}" alt="product image"/></td>
                            <td>${product.title}</td>
                            <td>${product.category}</td>
                            <td>$${product.price.toFixed(2)}</td>
                            <td>
                                <button>Edit</button>
                                <button onclick="deletePost(${product.id})">Delete</button>
                            </td>
                        </tr>`
                tbody.innerHTML += tr
            }
        })
}

function deletePost(postId) {
    const isConfirmed = confirm("Are you sure to delete the post?");
    if (isConfirmed)
        apiRequest.deletePostById(postId)
            .then(response => console.log(response))

}

function addNewPost() {
    const product = {
        id: 0,
        title: "First Product",
        description: "This is the testing product",
        price: 30,
        category: "jewelery",
        image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png"
    }
    apiRequest.savePost(product).then(response => {
        getLatestPost()
    })
}

function saveUser() {
    const user = {
        firstname: "Rubel",
        lastname: "Ali",
        email: "rubel@gmail.com",
        gender: "Male"
    }
    apiRequest.createUser(user)
        .then(response => console.log(response))
        .catch((error) => console.log(error));
}

window.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById("add-new")
    const addNewUserBtn = document.getElementById("add-new-user");
    getLatestPost();
    addBtn.addEventListener('click', addNewPost)
    addNewUserBtn.addEventListener('click', saveUser)
})


// const arr = [1, 2, 4, 5, 6];
// const entries = arr.entries()
// for (let [index, value] of entries) {
//     console.log(index)
//     console.log(value)
// }
