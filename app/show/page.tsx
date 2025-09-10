"use client";
import Link from "next/link";

import { useData } from "../_components/DataProvider";

const Show = ()=> {

    const {state, dispatch} = useData();

    return(
        <>
        
            <h2 style={{textAlign: "center", margin: "20px auto"}}>Records</h2>
            <div className="show-container">

                    {
                        state.users.map((user,i) => {
                            return(
                                <div className="box" key={i}>
                                    <h3>Name : {user.name}</h3>
                                    <p>
                                        Age : {user.age} <br />
                                        Email : {user.email} 
                                    </p>

                                    <input type="button" 
                                        title="Delete record"
                                        className="remove-btn" value="X" onClick={()=> dispatch({type: "del", payload: i})} 
                                    />
                                    
                                    <Link href={`/edit/${i}`}>
                                        <button className="edit-btn">Edit Record</button>
                                    </Link>
                                </div>
                            )
                        })
                    }
            </div>
        </>
    );
}

export default Show;