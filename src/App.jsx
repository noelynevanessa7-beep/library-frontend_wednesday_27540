import './App.css'
import { Routes, Route } from 'react-router-dom'
import Office from './components/Office'
import OfficeList from './components/OfficeList'
import LibraryMain from './components/LibraryMain'
import LibraryLogin from './components/LibraryLogin'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LibraryLogin />} />
        <Route path="/offices" element={<Office />} />
        <Route path="/office-list" element={<OfficeList />} />
        <Route path="/main" element={<LibraryMain />} />
      </Routes>
    </div>
  )
}

export default App