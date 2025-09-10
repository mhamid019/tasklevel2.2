"use client";
import React, { useState, useRef } from "react";
import { useData } from "../_components/DataProvider";

const Input = ()=> {

    const {dispatch} = useData();

    const [data, setData] = useState({name: "", age: 0, email: ""});
    const [error, setError] = useState("");
    const nameRef = useRef<HTMLInputElement>(null);

    const {name, age, email} = data;    

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=> {

        const {name, value} = e.currentTarget;
        setData({...data, [name]: value});
        setError(""); // remove error text on change
    }

    const handleSave = ()=> {

         if(!name || !age || !email) {
            console.log("not found");
            setError("Please fill the blank");

            // if (nameRef.current) {
            //     nameRef.current.focus();
            // }

            return;
        }
        nameRef.current?.focus();

        dispatch({type: "add", payload: data});
        setData({name: "", age: 0, email: ""});
    }

    return(
        <>
            <div className="form-container">

                <div className="input-form">

                    <h2>Fill the form</h2>

                    <label htmlFor="name">Full Name</label>
                    
                    <input type="text" id="name" name="name" placeholder="Name" value={data.name} 
                        onChange={handleChange}
                        ref={nameRef}
                        required
                    />

                    <label htmlFor="age">Age</label>

                    <input type="text" id="age" name="age" placeholder="Age" value={data.age} 
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="email">Email</label>

                    <input type="text" id="email" name="email" placeholder="Email" value={data.email} 
                        onChange={handleChange}
                        required
                    />

                    <p>{error}</p>

                    <input type="button" value="Save Data" 
                        onClick={handleSave}
                    />

                </div>

            </div>

        </>
    );
}

export default Input;