const freedelivery = 40;//сума бесплатной доставки
const  promoCode = "PEPERONI100"
let ordertotal = document.querySelector("#total")//общая сума заказа в корзине
let ordertotalNum = Number(ordertotal.textContent)//сума заказа
let inputPromo =document.querySelector("#input-promo-code")
let discount ;
let promodiscount  = 0;//скидка по промокоду
let addBtns = document.querySelectorAll(".addBtn")
let listEl = document.querySelector(".listPizza")// cartList
let cart = [];
let wrongPpromo = document.querySelector(".wrong-promo")
let buttonX = document.querySelector("#buttonX")
let deleteBasket = document.querySelector(".delete")
let deliveryPrice = document.querySelector("#deliveryPrice")








function delivery(){
console.log("434343434343434")

deliveryPrice.textContent = "бесплатно"

}

function paydelivery(){
    console.log(freedelivery)
    deliveryPrice.textContent = "5 €"
}



function addToCart(id, name, price){
    let existing = cart.find((item) => item.id === id)
    if (existing) {
        existing.qty += 1;

    } else{
        cart.push({id,name: name, price: price, qty: 1 });
    }
    ordertotalNum >=freedelivery ? delivery() : paydelivery()
   renderCard();
}

function renderCard(){
    listEl.innerHTML = cart.map((item) => {
        return `
            <li class="cart-item">
            <span>${item.name} </span> <span class="textBold">X ${item.qty} </span>
            <span>${item.price * item.qty} € </span>
            </li>
        `;
    }).join("")
    let sum = 0;

    cart.forEach((item) => {
        sum += item.price * item.qty;
    });
    ordertotal.textContent = sum;
    ordertotalNum = sum;
}



addBtns.forEach((addBtn) =>{
    addBtn.addEventListener("click", ()=>{
        addToCart(
            Number(addBtn.dataset.id),
            addBtn.dataset.name,
            Number(addBtn.dataset.price) 
    )})
    
})

deleteBasket.addEventListener("click", ()=>{
    cart.length = 0
    renderCard()
    paydelivery()
    
});



// if (ordertotal >= freedlivere){
// console.log("доставка бесплантая")
// }
// else{
//     console.log("стоимость доставки $5")
// }
//========= доставка платна или нет ======

if( ordertotal >= 50 ){
    discount = 20;
}
else if ( ordertotal >= 30){
    discount = 10;
}
else if (ordertotal >= 20){
    discount = 5;
}
else{
    discount = 0;
}

// console.log(` скидка ${discount}%`)

//========= скидки ============
 

function promo(){
   let a = inputPromo.value
    
if ( promoCode === a){
     promodiscount = 11;
      
     
       let pampam = promodiscount * ordertotalNum/100;
        let final = ordertotalNum - pampam;
        // console.log(final);
        ordertotal.textContent = final;
}
else{
    promodiscount = 0;
    
    
   
    wrongPpromo.classList.remove("block");
    


}
 
}







// console.log(`Скидка по промокоду ${promodiscount}%`);


//=========== скидочный промокод ==========

function getSizeLabel(diameter){
    // diameter < 25 ? console.log("Маленькая") : console.log("Большая");
    if(diameter < 25){
    return "Маленький";
    } 
    return "Большая"
}
getSizeLabel(23);

//======== разер пицци =========


 function canDeliver(distanceKM){

    return distanceKM <= 10 ;

    // if(distanceKM >=10){
    //     return "Довезём"
    // }
    // return "Увы, слишком далеке"
}
// console.log(canDeliver(6))
// console.log(canDeliver(20))

// if(canDeliver(7)){
//     console.log("Довезём")
// }
// else{
//     console.log("Увы, слишком далеке")
// }


// let number = 23

// if( number % 3 == 0){
//     console.log("чётное")

// }
// else{
//     console.log("не чётное")
// }
let orderNumber = 52
function isEven(number){
    return number % 2 == 0 
}
// isEven(orderNumber) ? console.log("купон") : console.log();
// ======== купон =========

function getPizzaOfTheDay(dayNumber){
    if(dayNumber % 2 == 0 ){
        return "Маринара" ;
    }
    return "Пепперони";
}
// console.log(getPizzaOfTheDay(623))
//========== пицца для =========

buttonX.addEventListener("click", () => {
    wrongPpromo.classList.add("block");
    // console.log("fbbbfbf")
});

