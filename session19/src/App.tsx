import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BaiTap4 from './assets/components/BaiTap4'
import BaiTap6 from './assets/components/BaiTap6'
import BaiTap1 from './assets/components/BaiTap1'
import BaiTap7 from './assets/components/BaiTap7'
import BaiTap3 from './assets/components/BaiTap3'
import BaiTap8 from './assets/components/BaiTap9'
import BaiTap9 from './assets/components/BaiTap9'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BaiTap1 />
      <BaiTap3 />
      <BaiTap4 />
      <BaiTap6 />
      <BaiTap7 />
      <BaiTap8 />
      <BaiTap9 />

    </>
  )
}

export default App
