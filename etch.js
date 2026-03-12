
const container=document.querySelector(".container")
const btnReset=document.querySelector(".btn-reset")

function createGrid (size){
    container.innerHTML="";
    const space=100/size;
    for (let i=0; i<(size*size); i++){
        const div=document.createElement("div")
        div.classList.add("grid-item")
        div.style.flex=`0 0 ${space}%`

        let currentOpacity=0.1
        div.style.opacity=currentOpacity
        div.addEventListener("mouseover", ()=>{
            const r=Math.floor(Math.random()*256)
            const g=Math.floor(Math.random()*256)
            const b=Math.floor(Math.random()*256)
            div.style.backgroundColor=`rgb(${r},${g},${b})`

            if (currentOpacity < 1){
                currentOpacity += 0.1;
                div.style.opacity=currentOpacity
            }            
    })
        container.appendChild(div)
    }
}
btnReset.addEventListener("click", ()=>{
    let size=prompt("How many squares per side? (max.100)")
    size=parseInt(size)

    if (size>0 && size<=100){
        createGrid(size)
    }else{
        alert ("Please, write a number between 1 and 100")
    }
})
createGrid(16)

