let box=document.querySelectorAll('.cell');
let reset=document.querySelector("#reset");
let message=document.querySelector("#message");
let play1=true;
let winnerpattern=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];
reset.addEventListener('click',()=>
{
    play1=true;
    box.forEach((box)=>{
        box.innerHTML="";
        })
        message.innerHTML="";
})
box.forEach((box)=>
{
    box.addEventListener('click',()=>
    {
        if(play1==true)
        {
            box.innerHTML="x";
            play1=false;
        }
        else
        {
            box.innerHTML="o";
            play1=true;
        }
        checkwinner();
       
    })


});
const checkwinner=()=>
{
    for( let pattern of winnerpattern)
    {
        let val1=box[pattern[0]].innerHTML;
        let val2=box[pattern[1]].innerHTML;
        let val3=box[pattern[2]].innerHTML;
        if(val1!="" && val1!=" " && val2!="")

            {
                if(val1==val2 && val2==val3) 
                {
                    if(val1=="x")
                    {
                        message.innerHTML="Player x wins";
                    }   
                    else{
                        message.innerHTML   ="Player o wins"; 
                    }
                }
            }
    }

}
//if winner disable boxes
const disableboxes=()=>
{
    box.forEach((box)=>
    {
        box.disabled=true;
    })
}   