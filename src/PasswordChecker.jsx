import React, { useEffect, useState } from 'react';

function PasswordChecker() {
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (pass.length < 8) {
      setMsg("Too Short!");
    } else {
      setMsg("This Password is Valid!");
    }
  }, [pass]);

  return (
    <div>
      <h1>Password Checker</h1>

      <input
        type="password"
        placeholder="Enter a password"
        onChange={(e) => setPass(e.target.value)}
      />

      <p>{msg}</p>
    </div>
  );
}

export default PasswordChecker;