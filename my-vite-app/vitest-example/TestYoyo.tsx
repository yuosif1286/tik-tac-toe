

export default function TestYoyo({name,age}: {name: string, age: number}) {
  return (
    <div>
      <h1>{name} Test Component!</h1>
      <h1>{age} years old </h1>
    </div>
  )
}