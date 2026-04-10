import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Customer from './components/Customer'

function App() {
//   const [list, setList] = useState('')
// const [text,setText]=useState([])
// const [editIndex,setEditIndex]=useState(null)

//  const handleAdd=()=>{
//      if(!list.trim()){
//       alert("input bos ola bilmez!!")
//       return;
//      }

//        if(editIndex!==null){
//         const update=[...text]
//         update[editIndex]=list
//         setText(update)
//         setEditIndex(null)
//         setList("")
//         return;
//        }
//        setText([...text,list])
//     setList("")
    
     
//  }

//  const handleDel=(index)=>{
//      const dlt=[...text]
//      dlt.splice(index,1)
//      setText(dlt)
//  }
//  const handleUpdate=(index)=>{
//     console.log(text[index]);
//     setList(text[index])
//      setEditIndex(index)
//  }
  return (
    <>
    
     
       {/* <div>
        <h1>Todo List</h1>
        <input type="text" value={list} onChange={(e)=>setList(e.target.value)} />
        <button onClick={handleAdd} className='addbtn'>{editIndex!==null?"🖍":'+'}</button>

      {
        text.map((item,index)=>{
          return(
              <div className='texts'>
          <p>{item}</p> 
          <div className='btns'>
            <button onClick={()=>handleDel(index)} className='delbtn'>⌦</button>
          <button onClick={()=>handleUpdate(index)} className='updatebtn'>🖍</button>
          </div>
        </div>
          )
        })
      }
      </div> */}
      <Customer />
   
    </>
  )
}

export default App
