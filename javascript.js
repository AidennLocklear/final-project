 var counter = 0
    let flashState = false;
    function fridgeInteract(){
        counter++
       if (counter == 1){
            document.body.style.backgroundColor = "purple"
            document.getElementById("fridgePtag").innerHTML = "go ahead press it again and see what it does"
       }
       if(counter == 2){
            document.getElementById("fridgePtag").innerHTML = "THE FRIDGE IS GONNA EXPLODE - QUICK GO THROUGH THE DOOR"
            setInterval(fridgeExplode, 1000);
       }
       if(counter == 3){
        for(let i = 1; i < 6000000000000; i++) {
            console.log(i)
        }
       }


console.log(counter)
    }
    function fridgeExplode(){
      flashState = !flashState;

        if (flashState) {
            document.body.style.backgroundColor = "yellow";
        } else {
            document.body.style.backgroundColor = "gray";
        }}
        function doorInteract(){
            if(counter >=2){
                console.log("WORKS?")
            window.location.href ="door.html"
            alert("Im glad to see you made it, if you took too long who knows what would have happened,")
            alert("nothing would have happened I dont know how to code a countdown so..")
            alert("thats a lie, if you clicked the fridge again after it said it was going to explode the tab would just crash")
            }
            
        }

