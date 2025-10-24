import { Route, Routes } from 'react-router'
import './App.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Features from './pages/Features'
import Testimonial from './pages/Testimonial'
import Pricing from './pages/Pricing'
function App() {

  return (
    <>
   <Layout>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/feature' element={<Features/>} />
      <Route path='/testimonial' element={<Testimonial/>} />
      <Route path='/pricing' element={<Pricing/>} />
    </Routes>
   </Layout>
    </>
  )
}

export default App
