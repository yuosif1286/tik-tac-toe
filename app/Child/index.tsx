import React from "react"

  function Child ({onClick,text}: {onClick: () => void,text:string})
{
    console.log('this render')
    return <button onClick={onClick}>{text} +</button>
}

export default React.memo(Child)