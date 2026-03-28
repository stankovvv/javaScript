const guestList = {
    name:
    ["john", "max", "nick", "mike",]
}
const person = prompt("input your name: ");
//guestList.name.includes(person) checkes the list
if (guestList.name.includes(person)){
    console.log("greetings")

} else {
    console.log("not allowed to enter")
};