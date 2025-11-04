let points = 0
let stop_points = 1
let pokemon_current_value = 0
let pokemon_opponent_value = 0
let lose = false
let point = false
let loop = 0
let pokemonNum2 = 0
NextUnlock()
const next = document.getElementById("next");
next.addEventListener("click",() => {
    if (point == true){
        points++
    }
    stop_points = points + 1
    let subject = Math.floor(Math.random()*8);
    const subject_html = document.querySelector("#subject")
    const next_button = document.querySelector("#next")
    const pokemon_vs = document.querySelector("#pokemon_vs")
    const score = document.querySelector("#score")
    next_button.innerHTML = `<input/>`
    next_button.innerHTML = `<input type="button" id = "next_css" value="Next" disabled />`
    pokemon_vs.innerHTML = `<div id = "pokemon_current">
        </div>
        <img id= "vs" src = "img/vsHoL.jfif">
        <div id = "pokemon_opponent">
        </div>`
    score.innerHTML = `<p>Score:${points}</p>`
    if (subject==0) {
        subject_html.textContent = "Height"
    }
    else if (subject== 1) {
        subject_html.textContent = "Weight"
    }
    else if (subject== 2) {
        subject_html.textContent = "Pokedex Number"
    }
    else if (subject== 3) {
        subject_html.textContent = "Hp"
    }
    else if (subject== 4) {
        subject_html.textContent = "Attack"
    }
    else if (subject== 5) {
        subject_html.textContent = "Defence"
    }
    else if (subject== 6) {
        subject_html.textContent = "Special Attack"
    }
    else if (subject== 7) {
        subject_html.textContent = "Speed"
    }
    if(loop == 0){
        let pokemonNum = (Math.floor(Math.random()*1010)+1).toString()
        let url = `https://pokeapi.co/api/v2/pokemon/${pokemonNum}`;
        fetch(url)
        .then(res =>res.json())
        .then(res =>{
            const pokemon_current = document.querySelector("#pokemon_current")
            pokemon_current.innerHTML = `<p>${res.name}</p>
            <img src="${res.sprites.front_default}">`
            console.log(res)
            if (subject==0) {
                pokemon_current_value = res.height
            }
            else if (subject== 1) {
                pokemon_current_value = res.weight
            }
            else if (subject== 2) {
                pokemon_current_value = res.id
            }
            else if (subject== 3) {
                pokemon_current_value = res.stats[0].base_stat
            }
            else if (subject== 4) {
                pokemon_current_value = res.stats[1].base_stat
            }
            else if (subject== 5) {
                pokemon_current_value = res.stats[2].base_stat
            }
            else if (subject== 6) {
                pokemon_current_value = res.stats[3].base_stat
            }
            else if (subject== 7) {
                pokemon_current_value = res.stats[4].base_stat
            }
    })
    }
    else if (loop != 0){
        let pokemonNum = pokemonNum2
        let url = `https://pokeapi.co/api/v2/pokemon/${pokemonNum}`;
        fetch(url)
        .then(res =>res.json())
        .then(res =>{
            const pokemon_current = document.querySelector("#pokemon_current")
            pokemon_current.innerHTML = `<p>${res.name}</p>
            <img src="${res.sprites.front_default}">`
            console.log(res)
            if (subject==0) {
                pokemon_current_value = res.height
            }
            else if (subject== 1) {
                pokemon_current_value = res.weight
            }
            else if (subject== 2) {
                pokemon_current_value = res.id
            }
            else if (subject== 3) {
                pokemon_current_value = res.stats[0].base_stat
            }
            else if (subject== 4) {
                pokemon_current_value = res.stats[1].base_stat
            }
            else if (subject== 5) {
                pokemon_current_value = res.stats[2].base_stat
            }
            else if (subject== 6) {
                pokemon_current_value = res.stats[3].base_stat
            }
            else if (subject== 7) {
                pokemon_current_value = res.stats[4].base_stat
            }
        })
    }
    pokemonNum2 = (Math.floor(Math.random()*1010)+1).toString()
    let url2 = `https://pokeapi.co/api/v2/pokemon/${pokemonNum2}`;
    fetch(url2)
    .then(res2 =>res2.json())
    .then(res2 =>{
        const pokemon_opponent = document.querySelector("#pokemon_opponent")
        pokemon_opponent.innerHTML = `<p>${res2.name}</p>
        <img src="${res2.sprites.front_default}">`
        console.log(res2)
        if (subject==0) {
            pokemon_opponent_value = res2.height
        }
        else if (subject== 1) {
            pokemon_opponent_value = res2.weight
        }
        else if (subject== 2) {
            pokemon_opponent_value = res2.id
        }
        else if (subject== 3) {
            pokemon_opponent_value = res2.stats[0].base_stat
        }
        else if (subject== 4) {
            pokemon_opponent_value = res2.stats[1].base_stat
        }
        else if (subject== 5) {
            pokemon_opponent_value = res2.stats[2].base_stat
        }
        else if (subject== 6) {
            pokemon_opponent_value = res2.stats[3].base_stat
        }
        else if (subject== 7) {
            pokemon_opponent_value = res2.stats[4].base_stat
        }
    })
        if (lose == true){
            const lost = document.querySelector("body")
            lost.innerHTML = `<div id = "lose">
            <p id = "lose_message">YOU GOT A SCORE OF ${points}<p>
             </div>`
        }
    loop++
})
function NextUnlock() {
    const next_button = document.querySelector("#next")
    next_button.innerHTML = `<input type="button" id = "next_css" value="Next">`
}
function Hchoice(){
    NextUnlock()
    if (pokemon_current_value > pokemon_opponent_value && points != stop_points){
        lose = false
        point = true
    }
    else if (pokemon_current_value == pokemon_opponent_value){
        lose = false
        point = false
    }
    else{
        lose = true
        point = false
    }
}
function Lchoice(){
    NextUnlock()
    if (pokemon_current_value < pokemon_opponent_value & points != stop_points){
        lose = false
        point = true
    }
    else if (pokemon_current_value == pokemon_opponent_value){
        lose = false 
        point = false
    }
    else{
        lose = true
        point = false
    }
}
// 1/4096