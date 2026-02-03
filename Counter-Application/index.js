
let counterElement=document.getElementById("counterValue");

function onIncrement(){
    let previousCountValue=counterElement.textContent;
   
    let updatedCountValue=parseInt(previousCountValue)+ 1;
    counterElement.textContent=updatedCountValue;

    if(updatedCountValue>0){
        counterElement.style.color="green";
    }
    else if(updatedCountValue<0){
        counterElement.style.color="red";
    }else{
        counterElement.style.color="black";
    }


}

function onDecrement(){
    let previousCountValue=counterElement.textContent;
    let updatedCountValue=parseInt(previousCountValue)-1 ;
    counterElement.textContent=updatedCountValue;
    if(updatedCountValue>0){
        counterElement.style.color="green";
    }
    else if(updatedCountValue<0){
        counterElement.style.color="red";
    }else{
        counterElement.style.color="black";
    }

}

function onReset(){
    
    let updatedCountValue=0;
    counterElement.textContent=updatedCountValue;
       if(updatedCountValue>0){
        counterElement.style.color="green";
    }
    else if(updatedCountValue<0){
        counterElement.style.color="red";
    }else{
        counterElement.style.color="black";
    }
}