import { user, userInfo } from "./user.js";

userInfo(user);

import { getUserInfo } from "./form.js";

const myForm = document.querySelector("#myForm");
const btnSend = document.querySelector("#btnSend");

btnSend.addEventListener("click", function (e) {
  e.preventDefault();
  const obj = getUserInfo(myForm);
  console.log(obj);
  if (obj !== undefined) {
    let div = document.querySelector(".result");
    div.classList.remove("hidden");
    div.innerHTML = ` <p>Name: ${obj.name},</p>
        <p>Age: ${obj.age},</p>
        <p>Phone: ${obj.phone},</p>
        <p>Password: ${obj.password},</p>`;
  }else{
    alert('Заполните все поля')
    return
  }
});
