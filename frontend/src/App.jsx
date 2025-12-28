import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./Pages/Home";
import { Login } from "./Auth/Login";
import { Signup } from "./Auth/Signup";
import { TaskForm } from "./Pages/TaskForm";
import { NotesForm } from "./Pages/NotesForm";
import { ProtectedRoute } from "./Auth/ProtectedRoute";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/addTask" element={<TaskForm />} />
                    <Route path="/addNote" element={<NotesForm />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
