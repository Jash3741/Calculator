let nums=document.querySelectorAll(".num");
let display=document.querySelector("#display_num");
let exp="";
const clear=(id) =>{
    if(id==="C")
    {
        exp=0;
    }
}
nums.forEach((val) => {
    val.addEventListener("click",()=>{
        const id=val.getAttribute("id");
       if(id==="equal")
       {
        exp=eval(exp);
        display.innerText=exp;
       }
       else if(id==="C")
       {
        exp=0;
        display.innerText=exp;
       }
       else{
        exp=exp+id;
        display.innerText=exp;
       }
    })
});