fetch("http://127.0.0.1:5500/shop.json")
  .then((res) => res.json())
  .then((data) => {
    let li = "";
    data.map((item) => {
      li += `
            <div class="col-12 col-sm-6 col-md-4">
            <div class="card shadow"  >
                <img  style="object-fit:contain" src="${item.image}" class="card-img-top" alt="...">
                <div class="card-body">
                  <a href="" class="card-title ">${item.title}</a>
                  <p class="stars">
                  <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                  ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                  ><i class="fa-solid fa-star"></i> <span>(5)</span>
                </p>
                  
                  <p>${item.description}</p>
                  
                  <p>${item.price}</p>
                  
                  <button id="btn-p" data-id="${item.id}" class="btn btn-success cart-button button "><i class="fa-solid fa-cart-shopping"></i></button>
                </div>
              </div>
        </div>`;
    });
    document.getElementById("shop").innerHTML = li;

    const cartBtn = document.querySelectorAll("#btn-p");
    getItemID(cartBtn);
  })

  .catch((err) => console.log(err));

let cart = [];

const getItemID = (cartBtn) => {
  cartBtn.forEach((btn) =>
    btn.addEventListener("click", () => {
      let product_id = btn.getAttribute("data-id");
      addToCart(product_id);
    })
  );
};

const addToCart = (product_id) => {
  let positionOfItemCart = cart.findIndex(
    (value) => value.product_id == product_id
  );

  if (cart <= 0) {
    cart = [
      {
        product_id: product_id,
        quantity: 1,
      },
    ];
  } else if (positionOfItemCart < 0) {
    cart.push({
      product_id: product_id,
      quantity: 1,
    });
  } else {
    cart[positionOfItemCart].quantity += 1;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  getCart(cart);
};

const cartAmount = document.querySelectorAll("#cart-amount");
const getCart = (cart) => {
  let cartItemCount = 0;
  cart.map((cart) => {
    cartItemCount += cart.quantity
  });
  localStorage.setItem("amount", cartItemCount)
  cartAmount.forEach(btn=>{
    btn.innerHTML = cartItemCount
  })
};

cartAmount.forEach(btn=>{
  btn.innerHTML = localStorage.getItem("amount")
})



// ==========================================================================================================
const langsData = {
  az: [
    "ANA SƏHİFƏ",
    "MENYU",
    "SƏHİFƏLƏR",
    "Haqqımızda",
    "Komandamız",
    "Rezervasiya",
    "MAĞAZA",
    "MƏQALƏ",
    "ƏLAQƏ",
    "<i class='fa-regular fa-user'></i>DAXİL OL",
    "<i class='fa-regular fa-user'></i> QEYDİYYAT",
    "AXTAR",
    "<i class='fa-solid fa-motorcycle'></i> SİFARİŞ",
  ],
  en: [
    "HOME",
    "MENU",
    "PAGES",
    "About Us",
    "Our Teams",
    "Reservation",
    "SHOP",
    "BLOG",
    "CONTACT US",
    "<i class='fa-regular fa-user'></i> LOGIN",
    "<i class='fa-regular fa-user'></i> REGISTER",
    "SEARCH",
    "<i class='fa-solid fa-motorcycle'></i> ORDER NOW",
  ],
};

const langsBtn = document.querySelector("#shop-lang");
const langsItem = document.querySelectorAll(".lang");
if (localStorage.getItem("btn") === null) {
  localStorage.setItem("btn", "En");
} else {
  langsBtn.onclick = () => {
    if (langsBtn.innerHTML == "Az") {
      for (let i in langsData.az) {
        langsItem[i].innerHTML = langsData.az[i];
      }
      localStorage.setItem("btn", "Az");
      langsBtn.innerHTML = "En";
    } else {
      for (let i in langsData.en) {
        langsItem[i].innerHTML = langsData.en[i];
      }
      localStorage.setItem("btn", "En");
      langsBtn.innerHTML = "Az";
    }
  };
}

if (localStorage.getItem("btn") === "Az") {
  for (let i in langsData.az) {
    langsItem[i].innerHTML = langsData.az[i];
  }
  langsBtn.innerHTML = "En";
} else {
  for (let i in langsData.en) {
    langsItem[i].innerHTML = langsData.en[i];
  }
  langsBtn.innerHTML = "Az";
}
