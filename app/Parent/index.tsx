import { useCallback, useState } from "react"
import Child from "~/Child"
export default function Parent(){
    const [count,setCount] = useState(0)
    const [text,setText] = useState("increment");
   const increment = useCallback(()=> {
     setCount((c)=>c+1)
   },[])
    return (
        <div>
            <h2>
                Count : {count}
            </h2>
            <input value={text} onChange={(e)=>setText(e.target.value)}/>
            <div >
                <Child onClick={increment} text={text}/>
            </div>
        </div>
    )
}