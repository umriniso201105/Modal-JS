const showBtn=document.querySelector(".signbtn")
const closeBtn=document.querySelector(".close")
const modal=document.querySelector(".modal_cont")

showBtn.addEventListener("click",()=>{
    modal.classList.remove("hide")
})
closeBtn.addEventListener("click",()=>{
    modal.classList.add("hide")
})