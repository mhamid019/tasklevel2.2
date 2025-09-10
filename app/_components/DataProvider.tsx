"use client";
import React, {createContext, useContext, useReducer } from "react";

export type User = {
    name: string;
    age: number;
    email: string;
};

type ActionType = {type: "add", payload: User} | {type: "reset"} | {type: "del", payload:number} | {type: "edit", id: number, payload: User};

type ContextType = {
    state:Records;
    dispatch: React.Dispatch<ActionType>;
}

type Records = {
    users: User[];
};

const is:Records = {users: []};

const reducer = (state:Records, action:ActionType):Records => {

    switch(action.type) {
        case "add" : 
            const rcds = [...state.users];
            rcds.push(action.payload);
            return {users: rcds};

        case "del" :
            const arr = [...state.users];
            arr.splice(action.payload, 1);
            return {users: arr};
        
        case "edit" :
            const editUser = [...state.users];
            editUser[action.id] = action.payload;
            return {...state, users: editUser}
        
        default : return state;
    }
}

const DataContext = createContext({} as ContextType);

export const useData = ()=> {
    return useContext(DataContext);
}

const DataProvider = ({children}:{children:React.ReactNode})=> {

    const [state, dispatch] = useReducer(reducer, is);

    return(
        <DataContext value={{state, dispatch}}>
            {children}    
        </DataContext>  
    );
}

export default DataProvider;