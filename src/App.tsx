import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import BlogPost from './components/BlogPost'
import BlogPostMemoryWall from './components/BlogPostMemoryWall'
import Home from './pages/Home'
import Work from './pages/Work'
import Videos from './pages/Videos'
import Games from './pages/Games'
import Art from './pages/Art'
import Writing from './pages/Writing'
import FromScratch from './pages/FromScratch'
import Architect from './pages/Architect'
import Robots from './pages/Robots'
import Edge from './pages/Edge'
import Cat from './pages/Cat'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/games" element={<Games />} />
          <Route path="/art" element={<Art />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/learning" element={<Home at="learning" />} />
          <Route path="/from-scratch" element={<FromScratch />} />
          <Route path="/architect" element={<Architect />} />
          <Route path="/robots" element={<Robots />} />
          <Route path="/edge" element={<Edge />} />
          <Route path="/cat" element={<Cat />} />
          <Route path="/blog/llm-raspberry-pi-zero-2w" element={<div className="post wrap"><BlogPost /></div>} />
          <Route path="/blog/why-4-cores-arent-4x-faster" element={<div className="post wrap"><BlogPostMemoryWall /></div>} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
