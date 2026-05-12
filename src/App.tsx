/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Login } from "./components/Login";
import { MainLayout } from "./components/MainLayout";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return <MainLayout onLogout={() => setIsLoggedIn(false)} />;
}
