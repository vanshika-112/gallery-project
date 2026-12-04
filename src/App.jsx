import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>

  if(userData.length > 0){
    printUserData = userData.map(function(elem, idx){
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <h1 className='text-center text-4xl pb-5'>Gallery</h1>
      <div className='flex flex-wrap gap-3 place-content-center'>
        {printUserData}
      </div>
      <div className='flex justify-between '>
        <button onClick={() => {
          if(index > 1){
            setIndex(index-1)
            setUserData([])
          }
        }} style={{opacity: index == 1 ? 0.5 : 1}}
        className='bg-amber-600 px-3 py-2 rounded-xl font-bold'>Prev</button>
        <h4 className='font-bold px-3 py-2'>Page {index}</h4>
        <button onClick={() => {
          setIndex(index+1)
          setUserData([])
        }} className='bg-amber-600 px-3 py-2 rounded-xl font-bold'>Next</button>        
      </div>
    </div>
  )
}

export default App