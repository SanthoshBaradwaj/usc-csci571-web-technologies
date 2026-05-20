import { useState } from 'react'

function App() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phno, setPhno] = useState("");
    const handleOnSubmit = async(e) => {
        alert("Sending " + JSON.stringify({ name, email, phno }));
        e.preventDefault();
        let result = await fetch(
            'http://localhost:5000/register', {
                method: "post",
                body: JSON.stringify({ name, email, phno }),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
        result = await result.json();
        console.warn(result);
        if (result) {
            alert("Data saved successfully");
            setEmail("");
            setName("");
            setPhno("");
        }
    }
    return ( <
        >
        <
        h1 > This is a React WebApp < /h1> <
        form action = "" >
        <
        input type = "text"
        placeholder = "name"
        value = { name }
        onChange = {
            (e) => setName(e.target.value)
        }
        /> <
        input type = "email"
        placeholder = "email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value)
        }
        />  <
        input type = "tel"
        placeholder = "mobile"
        value = { phno }
        onChange = {
            (e) => setPhno(e.target.value)
        }
        /> 

        <
        button type = "submit"
        onClick = { handleOnSubmit } > submit < /button> < /
        form >

        <
        />
    );
}

export default App;