import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Color = () => {
    const col = useSelector(state => state.co.c)
    const dis = useDispatch()

  return (
    <div>
        <div style={{ background: col, height: '100px'}}></div>
        <button onClick={() => dis({ type: 'SET_COLOR', payload:'blue'})}>Синий</button>
        <button onClick={() => dis({type: 'SET_COLOR', payload:'green'})}>Зеленый</button>
        <button onClick={() => dis({type:'SET_COLOR' ,payload: 'pink'})}>Pink</button>
        <button onClick={() => dis({type:'SET_COLOR' ,payload: 'black'})}>Black</button>
        <button onClick={() => dis({type:'SET_COLOR' ,payload: 'brown'})}>Brown</button>


       
    </div>
  )
}

export default Color