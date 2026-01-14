import { useState } from "react"
import Home from "../home/Home"
 
function Login() {
  const [isLogged, SetIsLogged] = useState<boolean>(false)
 
  return (
<>
    {
      isLogged ? (
        <>
        <Home titulo="Titulo" texto="texto aqui" />
        <button onClick={()=> SetIsLogged(!isLogged)}>Logout  </button>
      </>
      ) : (
        <div>
          <h2>Login</h2>
          <button onClick={()=> SetIsLogged(!isLogged)}>{isLogged? 'Logout' : 'Login'}</button>
        </div>
      )
    }
</>
  )
}
 
export default Login