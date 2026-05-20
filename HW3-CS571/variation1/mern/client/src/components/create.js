import React, { useState } from "react";
import { useNavigate } from "react-router";

export default function Create() {
    const [form, setForm] = useState({
        cricketerName: "",
        cricketerType: "",
        cricketerLevel: "",

    });
    const navigate = useNavigate();

    // These methods will update the state properties.
    function updateForm(value) {
        return setForm((prev) => {
            return {...prev, ...value };
        });
    }

    // This function will handle the submission.
    async function onSubmit(e) {
        e.preventDefault();

        // When a post request is sent to the create url, we'll add a new record to the database.
        const newPerson = {...form };

        await fetch("http://localhost:5000/record/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newPerson),
            })
            .catch(error => {
                window.alert(error);
                return;
            });

        setForm({ cricketerName: "", cricketerType: "", cricketerLevel: "" });
        navigate("/");
    }

    // This following section will display the form that takes the input from the user.
    return ( <
        div >
        <
        h3 > Create New Record < /h3> <
        form onSubmit = { onSubmit } >
        <
        div className = "form-group" >
        <
        label htmlFor = "cricketerName" > Cricketer Name < /label> <
        input type = "text"
        className = "form-control"
        id = "cricketerName"
        value = { form.cricketerName }
        onChange = {
            (e) => updateForm({ cricketerName: e.target.value })
        }
        /> < /
        div > <
        div className = "form-group" >
        <
        label htmlFor = "cricketerType" > Cricketer Type < /label> <
        input type = "text"
        className = "form-control"
        id = "cricketerType"
        value = { form.cricketerType }
        onChange = {
            (e) => updateForm({ cricketerType: e.target.value })
        }
        /> < /
        div > <
        div className = "form-group" >
        <
        div className = "form-check form-check-inline" >
        <
        input className = "form-check-input"
        type = "radio"
        name = "positionOptions"
        id = "positionIPL"
        value = "IPL"
        checked = { form.cricketerLevel === "IPL" }
        onChange = {
            (e) => updateForm({ cricketerLevel: e.target.value })
        }
        /> <
        label htmlFor = "positionIPL"
        className = "form-check-label" > IPL < /label> < /
        div > <
        div className = "form-check form-check-inline" >
        <
        input className = "form-check-input"
        type = "radio"
        name = "positionOptions"
        id = "positionODI"
        value = "ODI"
        checked = { form.cricketerLevel === "ODI" }
        onChange = {
            (e) => updateForm({ cricketerLevel: e.target.value })
        }
        /> <
        label htmlFor = "positionODI"
        className = "form-check-label" > ODI < /label> < /
        div > <
        div className = "form-check form-check-inline" >
        <
        input className = "form-check-input"
        type = "radio"
        name = "positionOptions"
        id = "positionTest"
        value = "Test"
        checked = { form.cricketerLevel === "Test" }
        onChange = {
            (e) => updateForm({ cricketerLevel: e.target.value })
        }
        /> <
        label htmlFor = "positionTest"
        className = "form-check-label" > Test < /label> < /
        div > <
        /div> <
        div className = "form-group" >
        <
        input type = "submit"
        value = "Create Cricketer"
        className = "btn btn-primary" /
        >
        <
        /div> < /
        form > <
        /div>
    );
}