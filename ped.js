
// categories
const loadCategories = () => {
    fetch(`https://openapi.programming-hero.com/api/peddy/categories`)
        .then((res) => res.json())
        // .then((data1)=> console.log("Display hocce",data1.categories))
        .then((data) => displayCategories(data.categories))
        .catch((error) => console.log(error));
};


const displayCategories = (categories) => {
    const categoryContainer = document.getElementById("categories-container");
    categoryContainer.innerHTML = ""
    categories.forEach((item) => {
        console.log("Display hocce nh", item);

        const buttonContainer = document.createElement("div");
        buttonContainer.innerHTML = `
    <button  onclick="showPet('${item.category.toLowerCase()}')" class="flex text-center gap-2 items-center px-4 py-3 rounded-lg font-semibold border border-gray-400 bg-transparent hover:bg-gray-100 transition"><img class="m-auto h-5 w-5  max-w-lg" src="${item.category_icon}"> ${item.category}</button>
    
    `
        categoryContainer.append(buttonContainer);
    });
};
const loadPet = () => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pets`)
        .then((res) => res.json())
        .then((data) => displayPet(data.pets))
        .catch((error) => console.log(error))
}

const showPet = (category) => {
    const fixedCategory = category.toLowerCase();
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${fixedCategory}`)
        .then((res) => res.json())
        .then((data) => {
            // console.log("Full API Response:", data);
            // console.log("Filtered pets:", data.pets);
            displayPet(data.data);
        })
        .catch((error) => console.log(error));
};



const displayPet = (pets) => {
    const petsContainer = document.getElementById("container-pet");
    petsContainer.innerHTML = ""

    if (!pets || pets.length === 0) {
        petsContainer.innerHTML = `
        
        <div class="flex justify-center items-center min-h-[60vh]">
            <div class="bg-[#f8f8f8] p-10 flex flex-col items-center text-center rounded-lg  shadow-md">
                <img class="h-32 w-32 mb-6" src="images/error.webp" alt="">
                <h2 class="text-2xl font-bold md:text-3xl lg:text-5xl">No Information Available</h2>
                <p class="text-gray-600 mt-4 max-w-xl">
                    It is a long established fact that a reader will be distracted by the readable content of a page when
                    looking at its layout. The point of using Lorem Ipsum is that it has a.
                </p>
            </div>
        </div>
    
        `;
        return;
    }

    pets.forEach((pet) => {
        console.log("for er modde pets", pet);

        const cardContainer = document.createElement("div");
        cardContainer.innerHTML = `
           <div class="card bg-base-100  shadow-sm">
            <figure class="px-5 pt-5">
                <img src="${pet.image}" alt="Shoes"
                    class="rounded-xl" />
            </figure>
            <div class="card-body  text-start">
                <h2 class="card-title">${pet.pet_name}</h2>
                <p>Breed: ${pet.breed}</p>
                <p>Birth: ${pet.date_of_birth}</p>
                <p>Gender: ${pet.gender}</p>
                <p>Price: ${pet.price}$</p>
                <div class="card-actions flex justify-center">
                    <button class="btn "><i class="fa-solid fa-thumbs-up"></i></button>
                    <button class="btn ">Adopt</button>
                   <button class="btn " onclick="showDetails('${pet.petId}')">Details</button>

                </div>
            </div>
        </div>
        
        `
        petsContainer.append(cardContainer);
    });
}

// const showDetails = (id) => {
//     fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
//         .then(res => res.json())
//         .then(data => {
//             console.log("Pet details:", data);
//             displayDetails(data)
//         })
//         .catch(error => console.log(error));
// };

// Show modal with transparent background
const showDetails = (id) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
        .then(res => res.json())
        .then(data => {
            const pet = data.petData || data.data || {}; // API structure অনুযায়ী ঠিক করে নাও
            const modal = document.getElementById("details-modal");
            const modalContent = document.getElementById("modal-content");
            console.log("detailofPets",id)
            modalContent.innerHTML = `
                <img src="${pet.image}" alt="${pet.pet_name}" 
                    class="w-40 h-40 object-cover rounded-xl mx-auto mb-4">
                <h2 class="text-2xl font-bold mb-2 text-[#0E7A81]">${pet.pet_name }</h2>
                <p class="text-gray-700"><strong>Breed:</strong> ${pet.breed }</p>
                <p class="text-gray-700"><strong>Gender:</strong> ${pet.gender }</p>
                <p class="text-gray-700"><strong>Price:</strong> ${pet.price ? `$${pet.price}` : "Not available"}</p>
                <p class="mt-3 text-gray-600 text-sm leading-relaxed">${pet.pet_details || "No description available."}</p>
            `;

            // Show modal
            modal.classList.remove("hidden");
            setTimeout(() => {
                modal.querySelector("div").classList.remove("scale-95");
                modal.querySelector("div").classList.add("scale-100");
            }, 10);
        })
        .catch(error => console.error(error));
};

// Close modal
const closeDetails = () => {
    const modal = document.getElementById("details-modal");
    const inner = modal.querySelector("div");
    inner.classList.remove("scale-100");
    inner.classList.add("scale-95");
    setTimeout(() => {
        modal.classList.add("hidden");
    }, 150);
};





loadCategories();
loadPet();