import { AuthProvider } from "./context/AuthContext"
import { UserProvider } from "./context/UserContext"
import { AppProvider } from "./context/AppContext"

import AppRouter from "./router/AppRouter"

const App = () => {
  return (
    <AuthProvider>
      <UserProvider>
        <AppProvider>
          <AppRouter />
        </AppProvider>
      </UserProvider>
    </AuthProvider>
  )
}

export default App