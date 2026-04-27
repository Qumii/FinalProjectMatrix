fetch("http://127.0.0.1:5500/shop.json")
  .then((res) => res.json())
  .then((data) => {
    let li = "";
    if (JSON.parse(localStorage.getItem("cart")) === null) {
      li = `<div class="h-cart d-flex justify-content-center"><h1>Your cart is currently empty!</h1></div>`;
    } else {
      JSON.parse(localStorage.getItem("cart")).map((cart) => {
        data.map((item) => {
          if (cart.product_id == item.id) {
            li += `
          <div class="cart-hs d-flex align-items-center justify-content-between">
          <div  style="width:15%" class="img-container">
            <img  style="width:100%" src="${item.image}" />
          </div>
          <div class="title-h" style="width:30%">
          <h4>${item.title}</h4>
          </div>
          <div class="price-h" style="width:20%">
          <h4>${item.price}</h4>
          </div>
          <div class="quant" style="width:10%">
          <input class="qnt" value=${cart.quantity}>
          </div>
          </div>      
          `;
          }
        });
      });
    }
    document.getElementById("tr-card-body").innerHTML = li;
  })

  .catch((err) => console.log(err));

const clearBtn = document.querySelector(".cart-clear");

clearBtn.addEventListener("click", () => {
  window.location.reload();
  localStorage.clear("cart");
});
