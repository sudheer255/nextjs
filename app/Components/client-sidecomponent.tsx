'use client';
import {useEffect } from "react"
import {useState} from "react";
export default function ClientSideRendering(){
    const [Products, setProducts]= useState([]);
    useEffect(()=>{
       async function fetchData(){
         const data=await fetch('http://localhost:3000/products')
         const json=await data.json()
         console.log('Client Side Rendering:',json)
         setProducts(json);
       }
       fetchData()
    },[])
    return(
        <>
        <h1>Client Side Rendering Component</h1>
        {Products.map((Product: any) => (
            <div key={Product.id} style={{border:"1px black solid",marginTop:'10px'}}>
            <h2>{Product.title}</h2>
            <p>{Product.description}</p>
            <p>price: ${Product.price}</p>
    </div>
        ))}
        </>)
}