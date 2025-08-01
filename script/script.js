console.log(axios);

const getData = async() => {
    try { 
        const respostaAPI = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );
        return respostaAPI.data
    } catch (error) { 
        console.log(error);
    }
    
};
getData();

const container = document.querySelector("#user-container");


const impDados = async() => {
    const dados = await getData();

    dados.forEach((user) => {
        
        const div = document.createElement("div");
        const nameElement = document.createElement("h2");
        nameElement.textContent = user.name ;

        div.appendChild(nameElement);
        container.appendChild(div);
    });
}; 

impDados();