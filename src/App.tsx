import { ThemeProvider } from './theme/ThemeProvider';
import { SignIn } from './pages/SignIn';

function App() {
  return (
    <ThemeProvider>
      <SignIn />
    </ThemeProvider>
  );
}

export default App;
