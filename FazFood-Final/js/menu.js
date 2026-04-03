const menum = document.getElementById("menum");

fetch("http://127.0.0.1:5500/menu.json")
  .then((res) => res.json())
  .then((data) => {
    let li = "";
    data.slice(0, 4).map((item) => {
      li += `
            <div class="col-12 col-sm-6 col-md-3">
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
                  
                  <a href="#" class="btn btn-success "><i class="fa-solid fa-cart-shopping"></i></a>
                </div>
              </div>
        </div>`;
    });

    const burger = document.getElementById("burger");
    const filtered = data.filter((item) => {
      return item.category == "Burger";
    });

    console.log(filtered);

    document.getElementById("menum").innerHTML = li;
  })
  .catch((err) => console.log(err));

// ==============================================================
const langgData = {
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
    "MENYU RESTAURANT",
    "Ana Səhifə",
    "Menyu Restaurant ",
    "MƏŞHUR YEMƏKLƏR",
    "<i class='fa-solid fa-burger'></i> BURGER",
    "<i class='fa-solid fa-pizza-slice'></i> PİZZA",
    "<i class='fa-solid fa-fish'></i> SUSHİ",
    "<i class='fa-solid fa-plate-wheat'></i> SALATLAR",
    "<i class='fa-solid fa-hotdog'></i> BURRİTO",
    "<i class='fa-solid fa-wheat-awn'></i> FRİLƏR",
    "<i class='fa-solid fa-mug-hot'></i> İÇKİLƏR",
    "YENİ LƏZZƏTİ KƏŞF EDİN",
    "SİZİ TƏƏCCÜBLƏNDİRMƏYİ SEVİRİK",
    "ÜÇLÜ CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span> ",
    "Elementum tempus egestas",
    "Elementum tempus egestas",
    "İKİ NƏFƏRLİK DESERT <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$49.00</span> ",
    "DƏNİZ MƏHSUKLARI EKSTRA YEMƏK<span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$59.00</span> ",
    "Elementum tempus egestas",
    "ÜÇLÜ CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$29.00</span> ",
    "Elementum tempus egestas",
    "ÜÇLÜ CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$29.00</span> ",
    "Elementum tempus egestas",
    "ÜÇLÜ CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$79.00</span> ",
    "Elementum tempus egestas",
    "KEYFİYYƏTLİ YEMƏKLƏR",
    "Lorem ipsum dolor sit amet, consectetur <br> adipisicing elit, sed doeiusmod tempor incididunt <br> ut labore et dolore magna aliqua.",
    "ORİJİNAL RESEPTLER",
    "Lorem ipsum dolor sit amet, consectetur <br> adipisicing elit, sed doeiusmod tempor incididunt <br> ut labore et dolore magna aliqua.",
    "SÜRƏTLİ ÇATDIRILMA",
    "Lorem ipsum dolor sit amet, consectetur <br> adipisicing elit, sed doeiusmod tempor incididunt <br> ut labore et dolore magna aliqua.",
    "SUPER <br> DADLI",
    "İNDİ BİZƏ ZƏNG EDİN:",
    "İNDİ SİFARİŞ EDİN  <i class='fa-solid fa-arrow-right'></i>",
    "30 DƏQİQƏ <br> ÇATDIRILMA!",
    "Görüş keçirirsinizsə, gec işləyin <BR> gecə və əlavə təkan lazımdır.",
    "SİFARİŞ EDİN  <i class='fa-solid fa-arrow-right'></i>",
    "ABUNƏ OLUN - İZLƏYİN - XƏBƏRLƏR",
    "TƏKLİFLƏR ÜÇÜN QOŞULUN",
    "Hamısını işə götürsək... Biz bunu yaxşı edirik! Bülletenə abunə olun <br> ən eksklüziv promosyonları əldə edin.",
    "ABUNƏ OLUN  <i class='fa-solid fa-arrow-right'></i>",
    "MƏHSULLAR",
    "BURGER",
    "KING DELIGHT MƏHSULLARI",
    "XIRTILDAYAN DADLAR",
    "SƏHƏR YEMƏYİ MƏHSULLARI",
    "UŞAQ MENYUSU",
    "DESERTLƏR",
    "İÇKİLƏR",
    "SOSLAR",
    "TEZ LİNKLƏR",
    "ANA SƏHİFƏ",
    "MENYU",
    "HAQQIMIZDA",
    "ƏLAQƏ",
    "AÇILIŞ SAATLARI",
    "Bazar ertəsi-Cümə: <span  style='color: rgb(167, 32, 32)' >8am-4pm</span> ",
    "Şənbə: <span style='color: rgb(167, 32, 32)'>8am-12am</span>",
    "Copyright © 2023 <span style='color: rgb(167, 32, 32)'>Fazfood</span>. Bütün hüquqlar qorunur"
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
    "MENU RESTAURANT",
    "Home Page",
    "Menu Restaurant",
    "POPULAR DISHES",
    "<i class='fa-solid fa-burger'></i> BURGER",
    "<i class='fa-solid fa-pizza-slice'></i> PIZZA",
    "<i class='fa-solid fa-fish'></i> SUSHI",
    "<i class='fa-solid fa-plate-wheat'></i> SALATS",
    "<i class='fa-solid fa-hotdog'></i> BURRITO",
    "<i class='fa-solid fa-wheat-awn'></i> FRIES",
    "<i class='fa-solid fa-mug-hot'></i> BEVERAGES",
    "EXPLORE THE NEW TASTE",
    "WE LOVE TO SURPRISE YOU",
    "TRIPLE CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span>",
    "Elementum tempus egestas",
    "Elementum tempus egestas",
    "THE DESSERT FOR TWO <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span>",
    "SEAFOOD EXTRA MEAL <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span>",
    "Elementum tempus egestas",
    "TRIPLE CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span>",
    "Elementum tempus egestas",
    "TRIPLE CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span>",
    "Elementum tempus egestas",
    "TRIPLE CHEESEBURGER <span class='text'style='font-size: 20px; font-weight: 200'>............................................................................ </span><span style='color: rgb(167, 32, 32)'>$39.00</span>",
    "Elementum tempus egestas",
    "QUALITY FOODS",
    "Lorem ipsum dolor sit amet, consectetur <br> adipisicing elit, sed doeiusmod tempor incididunt <br> ut labore et dolore magna aliqua.",

    "ORIGINAL RECIPES",
    "Lorem ipsum dolor sit amet, consectetur <br> adipisicing elit, sed doeiusmod tempor incididunt <br> ut labore et dolore magna aliqua.",
    "FAST DELIVERY",
    "Lorem ipsum dolor sit amet, consectetur <br> adipisicing elit, sed doeiusmod tempor incididunt <br> ut labore et dolore magna aliqua.",
    "SUPER <br> DELICIOUS",
    "CALL US NOW:",
    "ORDER NOW <i class='fa-solid fa-arrow-right'></i>",
    "30 MINUTES <br /> DELIVERY!",
    "If you’re having a meeting, working late <br /> at night and need an extra push.",
    "MAKE AN ORDER <i class='fa-solid fa-arrow-right'></i>",
    "SUBSCRIBE - FOLLOW - NEWSLETTER",
    "JOIN FOR HOT OFFERS",
    "If we go all out… We do it well! Subscribe to the newsletter <br /> to get the most exclusive promos.",
    " SUBSCRIBE <i class='fa-solid fa-arrow-right'></i>",
    "PRODUCTS",
    "BURGER",
    "KING DELIGHT PRODUCTS",
    "CRISPY FLAVORS",
    "BREAKFAST PRODUCTS",
    "KIDS MENU",
    "DESSERTS",
    "BEVERAGES",
    "SAUCES",
    "QUICK LINKS",
    "HOME",
    "MENU",
    "ABOUT US",
    "CONTACTS",
    "OPENING HOURS",
    "Monday-Friday:<span  style='color: rgb(167, 32, 32)'>8am-4pm</span>",
    "Saturday:  <span style='color: rgb(167, 32, 32)'>8am-12am</span>",
    "Copyright © 2023 <span style='color: rgb(167, 32, 32)'>Fazfood</span>. All rights reserved"
  ],
};

const langmBtn = document.querySelector("#menu-lang");
const langmItem = document.querySelectorAll(".lang");
if (localStorage.getItem("btn") === null) {
  localStorage.setItem("btn", "En");
} else {
  langmBtn.onclick = () => {
    if (langmBtn.innerHTML == "Az") {
      for (let i in langgData.az) {
        langmItem[i].innerHTML = langgData.az[i];
      }
      localStorage.setItem("btn", "Az");
      langmBtn.innerHTML = "En";
    } else {
      for (let i in langgData.en) {
        langmItem[i].innerHTML = langgData.en[i];
      }
      localStorage.setItem("btn", "En");
      langmBtn.innerHTML = "Az";
    }
  };
}

if (localStorage.getItem("btn") === "Az") {
  for (let i in langgData.az) {
    langmItem[i].innerHTML = langgData.az[i];
  }
  langmBtn.innerHTML = "En";
} else {
  for (let i in langgData.en) {
    langmItem[i].innerHTML = langgData.en[i];
  }
  langmBtn.innerHTML = "Az";
}
