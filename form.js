
export function getUserInfo(my_form) {
  let obj = {
  };

  for (let i = 0; i < my_form.elements.length; i++) {
    const element = my_form.elements[i];
    if (element.type === "submit" || element.type === "button") continue;
    if (element.value.trim() === "") {
      return;
    }
    obj[element.name] = element.value;
  }

  return obj;
}
