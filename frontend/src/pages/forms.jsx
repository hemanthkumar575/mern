import { useState} from "react";

function Form() {
    const [name, setName] = useState(" ");
    return(
        <>
        <input
        type ="text"
        placeholder="Enter name"
        onChance={(e)=>setName(e,EventTarget.value)}
        />
        <hr/>
        <input type="password"placeholder="Enternumber" />
        <hr/>
        <input type="email" Placeholder="Enter Email"/>
        </>
     );
}
export default Form;