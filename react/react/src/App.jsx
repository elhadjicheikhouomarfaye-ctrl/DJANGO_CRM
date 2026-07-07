import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './compenents/Home.jsx'
import Login from './compenents/Login.jsx'
import Register from './compenents/Register.jsx'
import Dashboard from './compenents/Dashboard.jsx'
import Contacts from './compenents/Contacts.jsx'
import Profile from './compenents/Profile.jsx'
import Filieres from './compenents/Filieres.jsx'
import MemberDetails from './compenents/MemberDetails.jsx'
import MemberEdit from './compenents/MemberEdit.jsx'
import Upload from './compenents/Upload.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/contacts' element={<Contacts />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/filieres' element={<Filieres />} />
        <Route path='/upload' element={<Upload />} />
        <Route path='/members/:id/detail' element={<MemberDetails />} />
        <Route path='/members/:id/edit' element={<MemberEdit />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App