import { useReducer } from "react";



const initialState = { count : 0};

function reducer(state:{count:number},action:{type:"increment"|"decrement"|"reset"})
{
    switch (action.type)
    {
        case("increment"):
         return {count: state.count+1}
         case("decrement"):
         return {count:state.count-1}
         case ("reset") :
            return {count :0}
            default :
              return state;
    }
}
export default function Counter()
{
    const [state,dispatch]= useReducer(reducer,initialState)

    return (
        <div>
            <h1>
                Count : {state.count}
            </h1>
            <button onClick={()=>dispatch({type:"increment"})}>+</button>
            <button onClick={()=>dispatch({type:"increment"})}>-</button>
            <button onClick={()=>dispatch({type:"reset"})}>reset</button>
        </div>
    )
}