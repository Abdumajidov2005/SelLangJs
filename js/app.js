const select_language = document.querySelector("#select_language");
const language_option = document.querySelector("#language_option");
const links = document.querySelectorAll(".links");
const bars = document.querySelector(".bars");
const modal = document.querySelector(".modal");
const nav = document.querySelector("nav");

const getLangData = {
  uzb: ["Bosh sahifa", "Ma'lumot", "Telefon", "Tarmoqlar"],
  eng: ["Home", "Information", "Phone", "Networks"],
  rus: ["Главная", "Информация", "Телефон", "Сети"],
};

const language_options = ["uzb", "eng", "rus"];

select_language.addEventListener("click", (e) => {
  e.stopPropagation();
  if (language_option.classList.contains("active")) {
    language_option.classList.remove("active");
  } else {
    language_option.classList.add("active");
  }
});

const handle = () => {
  language_option.classList.remove("active");
};

language_option.addEventListener("click", (e) => {
  e.stopPropagation();
});

window.addEventListener("click", (e) => {
  if (!select_language.contains(e.target)) {
    language_option.classList.remove("active");
  }
  if (!nav.contains(e.target)) {
    modal.classList.remove("active");
  }
});

const datas = (data) => {
  links.forEach((item) => {
    item.innerHTML = "";
  });
  getLangData[data].forEach((elemnt) => {
    links.forEach((item) => {
      item.innerHTML += `
    <li>${elemnt}</li>
    `;
    });
  });
};

datas("uzb");

const langData = () => {
  language_option.innerHTML = "";
  language_options.map((item) => {
    language_option.innerHTML += `
         <p onclick="datas('${item}'); handle();" class="language1">${item.toLocaleLowerCase()}</p>
        `;
  });
};

langData();

bars.addEventListener("click", () => {
  modal.classList.toggle("active");
});
