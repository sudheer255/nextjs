import Link from"next/link"
export default function HomePage(){
    return (
        <>
        <h1>Home Page</h1>
        <p>wellcome e-commerce storage</p>
        <Link href={"/products"}>see the product</Link>
        <button>see the products</button></>
    )
}