import Header from "./Header"
import Login,{Profile,Setting, UserKey} from "./UserCcmponent"

function App() {

  return (
    <>
      <Header/>
      <h1>Hello World</h1>
      <h1>I am Riya</h1>
      <Login/>
      <Profile/>
      <Setting/>
      <h1>{UserKey}</h1>
    </>
  )
}


export default App