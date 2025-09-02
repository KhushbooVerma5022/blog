import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from "./components/Navbar"
import HomePage from './components/HomePage'
import UserLogin from './components/UserLogin'
import Dashboard from './users/Dashboard'
import UsersLayout from './users/UsersLayout'
import AddBlogs from './users/AddBlogs'
import BlogList from './users/BlogList'
import BlogDetail from './components/BlogDetail'
import ProtectedRoute from './users/ProtectedRoute'
import EditBlog from './users/EditBlog'

function App() {

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {

  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/user');

  return (
    <>
        {!isAdminRoute && <Navbar />}
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/user/login' element={<UserLogin />} />
          <Route path='/blogs/:id' element={<BlogDetail />} />

          <Route path='/user' element={<UsersLayout />}>
            <Route path='dashboard' element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>}
            />

            <Route path='addblog' element={
              <ProtectedRoute>
                <AddBlogs />
              </ProtectedRoute>}
            />

            <Route path='editblog/:id' element={
              <ProtectedRoute>
                <EditBlog />
              </ProtectedRoute>}
            />

            <Route path='bloglist' element={
              <ProtectedRoute>
                <BlogList />
              </ProtectedRoute>}
            />

          </Route>

        </Routes>
    </>
  )

}

export default App
