"use client";

import React, { useData } from "@/app/_components/DataProvider";
import Link from "next/link";
import { useParams } from "next/navigation";
import {useEffect, useState } from "react";
import { User } from "@/app/_components/DataProvider";

const Edit = ()=> {

    const {state, dispatch} = useData();
    const {index} = useParams();
    
    const i = Number(index);
    const user = state.users[i];

    const [data, setData] = useState<User>({name: "", age: 0, email: ""});

    useEffect(()=> {
        setData({...user});
    }, [user]);
    


    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=> {
        const {name, value} = e.currentTarget;
        setData({...data, [name]: value});

    }

    const handleSave = ()=> {
        dispatch({type: "edit", id: i, payload: data});
        setData({name: "", age: 0, email: ""});
    }
    
    

    return(
        <>
            <h3 style={{textAlign: "center"}}>Edit Record</h3>

            <div className="update-cancel-container">
                <input type="text" name="name" placeholder="Name" value={data.name}
                    onChange={handleChange}
                />

                <input type="text" name="age" placeholder="Age" value={data.age} 
                    onChange={handleChange}
                />

                <input type="email" name="email" placeholder="Email" value={data.email}
                    onChange={handleChange}
                /> 

                <div className="btns">
                    <Link href="/show">
                        <input type="button" value="Update" 
                        onClick={handleSave}
                        />
                    </Link>

                    <Link href="/show">
                        <input type="button" value="Cancel" 
                        onClick={handleSave}
                        />
                    </Link>
                </div>


            </div>
            
        </>
    );
}

export default Edit;