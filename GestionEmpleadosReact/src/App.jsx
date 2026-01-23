import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TodosUsuarios from './components/TodosUsuarios';
import AgregarUsuario from './components/AgregarUsuario';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TodosUsuarios />} />
          <Route path="/agregarUsuario" element={<AgregarUsuario/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
