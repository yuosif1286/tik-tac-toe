


export default function slowFunction(num:number){
 console.log('calculations ....')
 let res=0;
    for(let i =0; i< 1000000000;i++)
    {
        res+=num
    }
 return res;
}