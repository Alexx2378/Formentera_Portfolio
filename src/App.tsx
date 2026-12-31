import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router'

import MainLayout from './components/layout/MainLayout'

import Home from './pages/Home'
import About from './pages/About'
import Works from './pages/Works'
import Achievements from './pages/Achievements'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="works" element={<Works />} />

          <Route
            path="achievements"
            element={<Achievements />}
          />

          <Route path="contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App