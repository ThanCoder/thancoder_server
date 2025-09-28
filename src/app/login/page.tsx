"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, TextField } from "@mui/material";

export default function LoginForm() {
  const [username, setUsername] = useState("than");
  const [password, setPassword] = useState("than");
  const router = useRouter();

  const handleLogin = async () => {
    
    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.ok) {
      router.push("/dashboard");
      
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="grid gap-3">
      <TextField
        id="outlined-basic"
        label="UserName"
        variant="outlined"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        id="outlined-basic"
        label="Password"
        variant="outlined"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button onClick={handleLogin} variant="contained">Login</Button>
    </div>
  );
}
