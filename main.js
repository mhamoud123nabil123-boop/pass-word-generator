let btn=document.querySelector("#create")
let inp=document.querySelector("#input")
let copyIcon=document.querySelector(".fa-copy")
let msg=document.querySelector(".container-alert")
function generatePassword() {
    let chars="1234567890qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM~#$%^&*()_+}{?><.,"
    let Passwordlength=14
    let password=""
    for (let index = 0; index < Passwordlength; index++) {
    password+=chars[Math.floor(Math.random() * (chars.length))]
    }
    inp.value=password
}
btn.addEventListener("click",function () {
    generatePassword()
})


copyIcon.addEventListener("click",()=>{
    if (inp.value !== "") {
        inp.select()
        navigator.clipboard.writeText(inp.value)
        msg.classList.remove("active")
        msg.textContent=`The password is: ${inp.value}`
    }
    
})
















