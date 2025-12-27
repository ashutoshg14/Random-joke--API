    const btn = document.querySelector(".btn");
    const result = document.querySelector(".result");

    const url = 'https://v2.jokeapi.dev/joke/Any?safe-mode';

    btn.addEventListener("click",async() =>{
        // console.log("Button was click")
        const jokeRandom =  await randomJoke();
        // console.log(jokeRandom);
        result.innerText = jokeRandom;
    
    });

    function jokeLogic(data) {
        switch(data.type){
        case "single":
            return data.joke;

        case  "twopart":
            return `${data.setup},${data.delivery}`;

        default: 
        return "No";

        }
    }

    async function randomJoke() {
        try{
                let res = await axios.get(url);
                return jokeLogic(res.data)

        }catch(e) {
            // console.log("Error",e)
            return "Not found"
        }
    }