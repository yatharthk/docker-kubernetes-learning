import { useState } from 'react'
import { goalsAppFe as GoalsApp } from './component/goalsApp'
import './App.css'

function App() {
  return (
    <>
      <section id="center">
       <div>
          <GoalsApp/>
        </div>
      </section>
    </>
  )
}

export default App
