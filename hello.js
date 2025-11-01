// i-au butonul 
// cream task-uri
// luam cu querryselectorall pe checkbox & delete
// cand fac buton un eveniment atunci iau valoarea din input 
// facem un eveniment pentru adaugare unei sarcini
// facem eveniment de stergere a sarcinei 
let parinte2 = document.getElementById("parinte-2")
let buton = document.querySelector(".adauga-btn")
let task2 = document.querySelector(".task-2")
buton.addEventListener("click", ()=>{
  let input = document.querySelector(".text")
  if(!input.value){
    return
  }
  let task = document.createElement("div")
  task.className = "task"
  task.innerHTML = `<input class="checkbox" type="checkbox">
        <p class="text-p">${input.value}</p>
        <svg class="delete" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></div>`
  parinte2.appendChild(task)
  task2.style.display = "none"  
  input.value = ""
  let deletes = document.querySelectorAll(".delete")
  deletes.forEach((d) => {
    d.addEventListener("click",()=>{
      let parinte = d.parentElement
      parinte.style.display = "none"
    })
 })
  let checkBoxes = document.querySelectorAll(".checkbox")
  checkBoxes.forEach((c)=>{
    c.addEventListener("click",()=>{
      if(c.checked){
        let parinte5 = c.parentElement
        parinte5.classList.add("bifat")
      }
      else{
        let parinte5 = c.parentElement
        parinte5.classList.remove("bifat")
      }
      
    })
  })
})



