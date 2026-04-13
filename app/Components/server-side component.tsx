export default async function ServerSideRendering(){
     const data=await fetch('http://localhost:3000/products')
         const json=await data.json()
    
    return(
        <>
        <h1>Client Side Rendering Component</h1>
        {json.map((Product: any) => (
            <div key={Product.id} style={{border:"1px black solid",marginTop:'10px'}}>
            <h2>{Product.title}</h2>
            <p>{Product.description}</p>
            <p>price: ${Product.price}</p>
    </div>
        ))}
        </>)
}