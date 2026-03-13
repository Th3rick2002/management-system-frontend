import {Route, Routes} from "react-router";
import {NotFoundPage} from "./pages/NotFoundPage.tsx";
import {ProviderPage} from "./pages/ProviderPage.tsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<h1>Hello World</h1>} />
            <Route path="/provider" element={<ProviderPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default App
