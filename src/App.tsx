import { Provider } from 'react-redux'
import './App.css'
import MainBooking from './ui'
import { store } from './store/store'

function App() {

  return (
    <>
      <Provider store={store}>
        <MainBooking />
      </Provider>
    </>
  )
}

export default App
