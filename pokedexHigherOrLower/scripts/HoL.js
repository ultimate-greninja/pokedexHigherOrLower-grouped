let points = 0
NextUnlock()
const next = document.getElementById("next");
next.addEventListener("click",() => {
    let subject = Math.floor(Math.random()*8);
    const subject_html = document.querySelector("#subject")
    const next_button = document.querySelector("#next")
    next_button.innerHTML = `<input/>`
    next_button.innerHTML = `<input type="button" id = "next_css" value="Next" disabled />`
    
    const pokemon_opponent = document.querySelector('#pokemon_opponent')
    
    const pokemon_current = document.querySelector('#pokemon_current')
    
    pokemon_current.innerHTML = '<p></p> <img/>'


    if (subject==0) {
        subject_html.textContent = "Height"
    }
    if (subject== 1) {
        subject_html.textContent = "Weight"
    }
    if (subject== 2) {
        subject_html.textContent = "Pokedex Number"
    }
    if (subject== 3) {
        subject_html.textContent = "Hp"
    }
    if (subject== 4) {
        subject_html.textContent = "Attack"
    }
    if (subject== 5) {
        subject_html.textContent = "Defence"
    }
    if (subject== 6) {
        subject_html.textContent = "Special Attack"
    }
    if (subject== 7) {
        subject_html.textContent = "Speed"
    }
    console.log(subject);
    let pokemonName = "doublade";
    let url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;
    fetch(url)
    .then(res =>res.json())
    .then(res =>{
        console.log(res);
    })
})
function NextUnlock() {
    const next_button = document.querySelector("#next")
    next_button.innerHTML = `<input type="button" id = "next_css" value="Next">`
}
// 1/4096