let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let search = document.getElementById("search");
let searchTitle = document.getElementById("searchTitle");
let searchCategory = document.getElementById("searchCategory");

let mood = "create";
let tmp;

// get title (الحساب)
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.backgroundColor = " rgb(57, 213, 119)";
  } else {
    total.innerHTML = "";
    total.style.background = "red";
  }
}

// حفظ الداتا
let DataPro;
if (localStorage.DataTran) {
  DataPro = JSON.parse(localStorage.DataTran);
} else {
  DataPro = [];
}

// إنشاء داتا
submit.onclick = function () {
  let NewPro = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value,
  };
  // count function
  if (title.value != "" && price.value != "" && category.value != "") {
    if (mood === "create") {
      if (NewPro.count > 1) {
        for (let i = 0; i < NewPro.count; i++) {
          DataPro.push(NewPro);
        }
      } else {
        DataPro.push(NewPro);
      }
      ClearData();
    } else {
      DataPro[tmp] = NewPro;
      mood = "create";
      submit.innerHTML = "Create";
      count.style.display = "block";
    }
  }
  localStorage.setItem("DataTran", JSON.stringify(DataPro));
  ClearData();
  readData();
};

// مسح الفورم بعد الإضافة
function ClearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  count.value = "";
  category.value = "";
  total.innerHTML = "";
}

// عرض البيانات
function readData() {
  getTotal();
  let table = "";
  for (let i = 0; i < DataPro.length; i++) {
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${DataPro[i].title}</td>
        <td>${DataPro[i].price}</td>
        <td>${DataPro[i].taxes}</td>
        <td>${DataPro[i].ads}</td>
        <td>${DataPro[i].discount}</td>
        <td>${DataPro[i].total}</td>
        <td>${DataPro[i].count}</td>
        <td>${DataPro[i].category}</td>
        <td><button onclick="updateData(${i})">update</button></td>
        <td><button onclick="deleteData(${i})">delete</button></td>
      </tr>
    `;
  }
  let delateall = document.getElementById("DlateAll");
  if (DataPro.length > 0) {
    delateall.innerHTML = '<button onclick="DelateAll()"> delete all</button>';
  } else {
    delateall.innerHTML = "";
  }

  document.getElementById("tbody").innerHTML = table;
}

// أول ما الصفحة تفتح يقرأ البيانات
readData();

// delatefunction

function deleteData(i) {
  DataPro.splice(i, 1);
  localStorage.DataTran = JSON.stringify(DataPro);
  readData();
}

// delateall

function DelateAll() {
  localStorage.clear();
  DataPro.splice(0);
  readData();
}

// update function
function updateData(i) {
  title.value = DataPro[i].title;
  price.value = DataPro[i].price;
  taxes.value = DataPro[i].taxes;
  ads.value = DataPro[i].ads;
  discount.value = DataPro[i].discount;
  getTotal();
  count.style.display = "none";
  category.value = DataPro[i].category;

  submit.innerHTML = "update";
  mood = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}

//  FUNCTION FUCOS search
let searchMood = "title";

function getSearchMood(id) {
  if (id == "searchTitle") {
    searchMood == "title";
  } else {
    searchMood == "category";
  }
  search.placeholder = "search by " + searchMood;
  search.focus();
  readData();
}

function searchData(value) {
  let table = "";
  if ((searchMood = "title")) {
    for (let i = 0; i < DataPro.length; i++) {
      if (DataPro[i].title.includes(value)) {
        table += `
      <tr>
        <td>${i + 1}</td>
        <td>${DataPro[i].title}</td>
        <td>${DataPro[i].price}</td>
        <td>${DataPro[i].taxes}</td>
        <td>${DataPro[i].ads}</td>
        <td>${DataPro[i].discount}</td>
        <td>${DataPro[i].total}</td>
        <td>${DataPro[i].count}</td>
        <td>${DataPro[i].category}</td>
        <td><button onclick="updateData(${i})">update</button></td>
        <td><button onclick="deleteData(${i})">delete</button></td>
      </tr>
    `;
      } else {
        if (DataPro[i].category.includes(value)) {
          table += `
      <tr>
        <td>${i + 1}</td>
        <td>${DataPro[i].title}</td>
        <td>${DataPro[i].price}</td>
        <td>${DataPro[i].taxes}</td>
        <td>${DataPro[i].ads}</td>
        <td>${DataPro[i].discount}</td>
        <td>${DataPro[i].total}</td>
        <td>${DataPro[i].count}</td>
        <td>${DataPro[i].category}</td>
        <td><button onclick="updateData(${i})">update</button></td>
        <td><button onclick="deleteData(${i})">delete</button></td>
      </tr>
    `;
        }
      }
    }
    document.getElementById("tbody").innerHTML = table;
    {
    }
  }
}
