// import React, { Component } from 'react'

// export default  class State  extends Component {
//     constructor(){
//         super()
//         this.state ={
//             Count:0
//         }
//     }
//     handleDecrement =()=>{
//       this.setState({
//         count: this.state.count-1
//       })
//     }
//   render() {
//     const{count}= this.state
//     return (
//       <div>
//         <h2>this is stateful components</h2>
//         <h3>count:{count} </h3>
//         {/* <button onClick={()=>this.setState({count:count+1})}>increament</button> */}
//         <button onClick={this.handleIn}></button>
//         <button onClick={this.handleDecrement}>decrement</button>
//       </div>
//     )
//   }
// }

import React,{useState}from 'react'

 export default function State() {
  // const[count,setCount]= useState(0)
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")  
  // const handleDecrement=()=>{
  //   setCount(count-1)
  // }
  function handleSubmit(x){
    x.preventDefault()
    localStorage.setItem("user",JSON.stringify({emil: email,password:password}))
  }
  let data =localStorage.getItem("user")
  let json = JSON.parse(data);
  console.log(json)
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <button type='submit'>login</button>
      </form>
      {/* <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={handleDecrement}>-</button> */}
    </div>
  )
}
<input
type='email'
value={password}
capture}
const handleDecrement=()=> {
  if(count>4){
    TransformStream("Do not add more that 4")
  }
  else{
    setCount(count+1)
  }
}