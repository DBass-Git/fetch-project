async function fetchData() {

    try{

        const wordAndDefinition = document.getElementById("wordAndDefinition").value.toLowerCase();

        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${wordAndDefinition}`);

        if(!response.ok) {
            throw new Error("Unable to fetch");
        }

        const data = await response.json();
        const definition = data[0].meanings[0].definitions[0].definition;
        const definitionDisplay = document.getElementById('definition');
        const example = data[0].meanings[0].definitions[0].example;
        const exampleDisplay = document.getElementById('example');

        document.getElementById('definition').textContent = definition;
        document.getElementById('example').textContent = example;
        
    }
    catch(error) {
        console.error(error);
    }
}
document.getElementById('info').addEventListener("click", function() {
    window.alert("The background is a gradient using the iconic terminal colors: black, red, and green")
})
