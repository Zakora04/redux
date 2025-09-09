import React from 'react'
import Counter from './pages/CounterApp'
import TodoApp from './pages/TodoApp'
import ThemeApp from './pages/ThemeApp'
import UserApp from './pages/UserApp'
// import Counterpage from './components/CounterPage'

const App:React.FC=()=> {
  return (
    <div>
      <Counter/>
      <TodoApp/>
      <ThemeApp/>
      <UserApp/>
      {/* <Counterpage/> */}
    </div>
  )
}
export default App
