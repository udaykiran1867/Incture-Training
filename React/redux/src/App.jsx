
import './App.css'
import Counter from './components/Counter'
import ProductList from './components/ProductList'
import Cart from './components/cart'
import UserList from './api/UserList'
import UserListAxios from './api/UserListAxios'
import Fetch from './middleware/Fetch'
import FirstError from './error/FirstError'
import Second from './error/second'
import ErrorBoundary from './error/errorBoundary'
function App() {
  

  return (
    <div>
      <h1>API</h1>
      <p>Please try after sometime .....</p>
        <ErrorBoundary>
          <FirstError/>
        </ErrorBoundary>
    </div>
    
  )
}

export default App
