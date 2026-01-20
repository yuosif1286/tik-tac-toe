import { useCallback, useMemo, useState } from "react"
import slowFunction from "~/helpers";

export default function Parent(){
    const [number,setNumber] = useState(1)
    const [text,setText] = useState("increment");
     
    const result = useMemo(()=>slowFunction(number),[number])
    return (
        <div>
           <input value={number} type="number" onChange={(e)=> setNumber(Number(e.target.value))}/>
           <input value={text} type="string" onChange={((e)=>setText(e.target.value))}/>
        
           <div>{result}</div>
        </div>
    )
}