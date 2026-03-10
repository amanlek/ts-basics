import {useState} from "react";

export const useTodoInput = (onAdd : (text: string)=> void)=>{
    const [text, setText] = useState("");

    const handleAdd=()=>{
        if(!text.trim()) return;

        onAdd(text);
        setText("");
    }

    return{
        text,
        setText,
        handleAdd
    };
}