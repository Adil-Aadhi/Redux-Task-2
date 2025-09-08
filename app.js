import { store } from "./store.js";

const value=document.getElementById('state')
        const IncBtn=document.getElementById('inc')
        const DecBtn=document.getElementById('dec')

        const Input=document.getElementById("text")
        const container=document.getElementById("container")


        IncBtn.addEventListener('click',()=>{
            store.dispatch({type:"INCREAMENT"})
        })
        DecBtn.addEventListener('click',()=>{
            store.dispatch({type:"DECREMENT"})
        })

        Input.addEventListener("input",()=>{
            store.dispatch({type:"SET_COLOR", payload:Input.value})
        })

        store.subscribe(()=>{
        
            value.textContent=store.getState().Counter
            container.style.backgroundColor=store.getState().Color
        })
