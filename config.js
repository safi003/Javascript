function add() {
    let plusButtons = document.querySelectorAll(".fa-plus-circle");

    plusButtons.forEach((btn) => {
        btn.addEventListener("click", () => {

            let card = btn.closest(".card-body");

            let quantity = card.querySelector(".quantity");
            let currentQty = parseInt(quantity.innerText);

            quantity.innerText = currentQty + 1;
            Total()
        });
        
    });
}
add();

function Total(){
    let totalButtons = document.querySelector(".total");
    // totalButtons = parseInt(totalButtons.innerText);
    let total = 0
    document.querySelectorAll(".card-body").forEach((card) =>{
        let price = card.querySelector(".unit-price")
        let currentprice = parseInt(price.innerText.replace("$", ""));
        
        let quantity = card.querySelector(".quantity");
        let currentQty = parseInt(quantity.innerText);
        
        total += currentprice * currentQty
    })
    totalButtons.innerText = total 
    
}

function supp() {
    let minusButtons = document.querySelectorAll(".fa-minus-circle");

    minusButtons.forEach((btn) => {
        btn.addEventListener("click", () => {

            let card = btn.closest(".card-body");

            let quantity = card.querySelector(".quantity");
            let currentQty = parseInt(quantity.innerText);

            if (currentQty > 0) {
                quantity.innerText = currentQty - 1;
            }
            Total()
        });
    });
}

supp();

function like(){
    let hearts = document.querySelectorAll(".fa-heart");

    hearts.forEach((heart) =>{
        heart.addEventListener("click", () =>{
            heart.classList.toggle("heart-active")
        })
    })
}
like()

function DELETE() {
    let trashButtons = document.querySelectorAll(".fa-trash-alt");

    trashButtons.forEach((btn) => {
        btn.addEventListener("click", () => {

            let card = btn.closest(".card");
            card.style.display = "none";

        });
    });
}

DELETE();
