import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import MainLayout from './components/layout/MainLayout'

import Home from './pages/Home'
import About from './pages/About'
import Works from './pages/Works'
import GraphicCollectionDetail from './pages/GraphicCollectionDetail'
import WorkDetail from './pages/WorkDetail'
import Certifications from './pages/Certifications'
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
          <Route path="works/collections/*" element={<GraphicCollectionDetail />} />
          <Route path="works/:slug" element={<WorkDetail />} />

          <Route path="certifications" element={<Certifications />} />
          <Route path="achievements" element={<Navigate to="/certifications" replace />} />

          <Route path="contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
