import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import App from './App';
import { ConsentScreen } from './components/ConsentScreen/ConsentScreen';
import { LoginErrorScreen } from './components/LoginErrorScreen/LoginErrorScreen';
import { LoginScreen } from './components/LoginScreen/LoginScreen';
import { PlanSelectionScreen } from './components/PlanSelectionScreen/PlanSelectionScreen';
import { SignUpScreen } from './components/SignUpScreen/SignUpScreen';
import './index.css';

/**
 * 라우팅은 여기 한 곳에만 있다.
 *
 * 화면이 늘면 이 표에 `<Route>` 를 한 줄 더한다.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/harness" replace />} />
        <Route path="/harness" element={<App />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignUpScreen />} />
        <Route path="/consent" element={<ConsentScreen />} />
        <Route path="/plans" element={<PlanSelectionScreen />} />
        <Route path="/login-error" element={<LoginErrorScreen />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
