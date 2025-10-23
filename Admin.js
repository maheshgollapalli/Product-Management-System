async function showData() {
    let res=await fetch("http://localhost:3000/products")
    try{
        if(!res.ok){
            throw new Error("Data not found")
        }
        let data=await res.json()
        
        getData(data)
    }
    catch(error){
        console.error(error);
        
    }
}
showData()

function getData(data) {
    let container=document.getElementById("container")
    let item=document.createElement("div")
    item.innerHTML=data.map(obj => {
    return `
            <h3>id:${obj.id}</h3><br>
            <p>${obj.title}</p><br>
            <center><img src="${obj.image}"/ class="image"></center><br>
            Price:${obj.price}<br>
            Description:${obj.description}<br>
            Category:${obj.category}<br>
            Rating:${obj.rate}
            Quantity:${obj.count}<br>
            <button id='deletebtn${obj.id}'>Delete</button>
            <button id='editbtn${obj.id}'>Edit</button>
        `
    }).join("");

    container.appendChild(item)
    data.forEach(obj => {
        let deletebtn=document.getElementById(`deletebtn${obj.id}`)
        deletebtn.onclick=()=>{
            deleteProduct(obj.id)
            
        }
        let editbtn=document.getElementById(`editbtn${obj.id}`)
        editbtn.onclick=()=>{
            editProduct(obj.id);
        }
    });
}



async function deleteProduct(id){
    let res=await fetch(`http://localhost:3000/products/${id}`,{method:"DELETE"})
    try{
        if(!res){
            throw new Error("Data not deleted")
        }
        alert("Data successfully deleted")
    }
    catch(error){
        console.log(error);
    }
}

async function editProduct(id){
    let productId=document.getElementById("id")
    let name=document.getElementById("name")
    let price=document.getElementById("price")
    let description=document.getElementById("description")
    let category=document.getElementById("category")
    let image=document.getElementById("image")
    let rating=document.getElementById("rating")
    let quantity=document.getElementById("quantity")

    let res=await fetch(`http://localhost:3000/products/${id}`)
    try{
        if(!res){
            throw new Error("Data not edited")
        }
        let item=await res.json()
        productId.value = item.id;
        name.value = item.title;
        price.value = item.price;
        description.value = item.description;
        category.value = item.category;
        image.value = item.image;
        rating.value = item.rate;
        quantity.value = item.count;
        
    }
    catch(error){
        console.log(error);
    }
}

async function sendData() {
    let productId=document.getElementById("id").value
    let name=document.getElementById("name").value
    let price=document.getElementById("price").value
    let description=document.getElementById("description").value
    let category=document.getElementById("category").value
    let image=document.getElementById("image").value
    let rating=document.getElementById("rating").value
    let quantity=document.getElementById("quantity").value

    let obj={
        "title":name,
        "price":price,
        "description":description,
        "category":category,
        "image":image,
        "rate":rating,
        "count":quantity
    }

    let URL, method;

    if (productId) {
        
        URL = `http://localhost:3000/products/${productId}`;
        method = "PUT";
        obj.id = Number(productId);
    } else {
        URL = "http://localhost:3000/products";
        method = "POST";
    }

    let res = await fetch(URL, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(obj)
    });

    try {
        if (!res.ok) {
            throw new Error("Failed to save data");
        }

        alert(productId ? "Product updated successfully" : "Product added successfully");
        showData();
    }
    catch (error) {
        console.log(error)
    }

}
