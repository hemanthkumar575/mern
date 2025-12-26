import { useState } from "react";

function Count(){
    const[Value,SetValue]=useState(0);
    return(
        <>
        <p>Count:{Value}</p>
        <button onClick={()=>SetValue(Value+1)}>Increase</button>
                <button onClick={()=>SetValue(Value-1)}>decrease</button>

        </>

        
    );

}
export default Count;