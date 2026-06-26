import Fragment from './1.Fragments'
import Jsx from './2. Jsx vs WJsx/Jsx'
import WJsx from './2. Jsx vs WJsx/WJsx'
// import HtmlCss from './3.HtmlCss'
import Sass from './4.Sass'
import Less from './5.Less'
import HtmlJs from './6.HtmlJavascript'
import Functional from './7.Components/Functional'
import ParentProps from './8.Props/Parent'
// import Navbar from './9.Practice_project/Navbar/Navbar'
// import Hero from './9.Practice_project/Hero/Hero'
// import Card from './9.Practice_project/Card/Card'
// import Footer from './9.Practice_project/Footer/Footer'
import UseState from './10.Hooks/UseState/UseState'
import Slider from './11.Carousel/Carousel'
import Pagination from './12.Pagination/Pagination'
import UseEffect from './10.Hooks/UseEffect/UseEffect'
import FetchApi from './13.Fetching API/UseEffect'
import UseRef from './10.Hooks/UseRef/UseRef'
import SearchFeature from './14.Search Feature/UseEffect'
import UseEffect2 from './10.Hooks/UseEffect/UseEffect2'
import UseMemo from './10.Hooks/UseMemo/UseMemo'
import UseCallback from './10.Hooks/UseCallback/UseCallback'
import UseId from './10.Hooks/UseId/UseId'
import UseReducer from './10.Hooks/UseReducer/UseReducer'
import CartEx from './10.Hooks/UseReducer/CartEx'
import MakeupAPI from './MakeupAPI'
import PropsDrilling from './15.Props Drilling/Parent'
import UseContext from './10.Hooks/UseContext/Parent'
import DarkThemeContext from './16.DarkLight with Context/Hero'
import UseLayoutEffect from './10.Hooks/UseLayoutEffect/UseLayoutEffect'

// import Navbar from './17.ReactRouter/Navbar'
// import Home from './17.ReactRouter/Home'
// import About from './17.ReactRouter/About'
// import Contact from './17.ReactRouter/Contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import Navbar from './Pixabay/Components/LayoutCompoments/Navbar'
// import Card from './Pixabay/Components/LayoutCompoments/Card'
// import Footer from './Pixabay/Components/LayoutCompoments/Footer'
// import { useState } from 'react'

import EmailJs from './18. Emailjs Project'

import CustomHooks from './19.Design Pattern/Custom Hooks'
import CompoundPattern from './19.Design Pattern/CompoundPattern'
import HigherOrderComponent from './19.Design Pattern/HigherOrderComponent'

// Firebase Auth
import Login from './20.Firebase Auth/Login'
import Signup from './20.Firebase Auth/Signup'
import Home from './20.Firebase Auth/Home'
import PrivateRoute from './20.Firebase Auth/PrivateRoute'

//Controlled Vs Uncontrolled Component
import Controlled from './21.Controlled Vs Uncontrolled Component/Controlled'
import Uncontrolled from './21.Controlled Vs Uncontrolled Component/Uncontrolled'

//Suspense Component
import SuspenseComponent from './22.Suspense Component'

//Infinte Scroll
import InfiniteScrollComponent from './24.Infinite Scroll'

function App() {

  // const [search, setSearch] = useState('');

  return (
    <div>
      {/* <Fragment /> */}
      {/* <Jsx /> */}
      {/* <WJsx />  */}
      {/* <HtmlCss /> */}
      {/* <Sass /> */}
      {/* <Less /> */}
      {/* <HtmlJs /> */}
      {/* <Functional/> */}
      {/* <ParentProps />   */}
      {/* <Navbar />
      <Hero />
      <Card />
      <Footer/> */}
      {/* <UseState/> */}
      {/* <Slider /> */}
      {/* <Pagination /> */}
      {/* <UseEffect /> */}
      {/* <FetchApi /> */}
      {/* <UseRef/> */}
      {/* <UseEffect2 /> */}
      {/* <SearchFeature /> */}
      {/* <UseMemo /> */}
      {/* <UseCallback /> */}
      {/* <UseId /> */}
      {/* <UseReducer /> */}
      {/* <CartEx /> */}
      <MakeupAPI />
      {/* <PropsDrilling /> */}
      {/* <UseContext /> */}
      {/* <DarkThemeContext /> */}
      {/* <UseLayoutEffect /> */}
      {/* <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>} />
          <Route path='*' element={<h1>Page Not Found</h1>} />
        </Routes>
      </BrowserRouter> */}
      {/* <Navbar search={search} setSearch={setSearch}/>
      <Card search={search}/>
      <Footer />   */}
      {/* <EmailJs /> */}
      {/* <CustomHooks /> */}
      {/* <CompoundPattern /> */}
      {/* <HigherOrderComponent /> */}

      {/* Firebase Auth */}
      {/* <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/home' element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          } />
          <Route path='*' element={<h1>404 Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>  */}

      {/* <Controlled /> */}
      {/* <Uncontrolled /> */}

      {/* <SuspenseComponent /> */}
      {/* <InfiniteScrollComponent /> */}
    </div>

  )
}

export default App;