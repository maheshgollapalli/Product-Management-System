async function showData() {
    let res = await fetch("http://localhost:3000/products");
    try {
        if (!res.ok) {
            throw new Error("Data not found");
        }
        let data = await res.json();
        getData(data);
    } catch (error) {
        console.error(error);
    }
}
showData();

function getData(data) {
    let container = document.getElementById("container");
    container.innerHTML = ""; // Clear old data before showing new data

    // Loop through products and show each one
    data.forEach(obj => {
        let item = document.createElement("div");
        item.className = "product-card"; // optional class for styling

        item.innerHTML = `
            <h3>ID: ${obj.id}</h3>
            <p>Title: ${obj.title}</p>
            <center><img src="${obj.image}" class="image" /></center>
            <p>Price: ${obj.price}</p>
            <p>Description: ${obj.description}</p>
            <p>Category: ${obj.category}</p>
            <p>Rating: ${obj.rate}</p>
            <p>Quantity: ${obj.count}</p>
            <button>Buy</button>
        `;

        container.appendChild(item);
    });
}
