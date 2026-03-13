import {Route, Routes, Navigate} from "react-router";
import {NotFoundPage} from "./pages/NotFoundPage.tsx";
import {ProviderPage} from "./pages/ProviderPage.tsx";
import {ProductPage} from "./pages/ProductPage.tsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/provider" replace />} />
            <Route path="/provider" element={<ProviderPage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default App
