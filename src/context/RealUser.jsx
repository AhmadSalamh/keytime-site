import { createContext, useState } from "react";

export const User = createContext("");

export default function RealUser({ children }) {
  const [role, setRole] = useState(true);
  return <User.Provider value={{ role, setRole }}>{children}</User.Provider>;
}
