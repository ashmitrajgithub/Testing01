import { useState } from 'react';
import classes from './Login.module.css';
const Login = () => {
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(username,password)
  };

  return (
    <div className={classes.loginContainer}>
    <div className={classes.loginMain}>
      <form>
        <label htmlFor="username" className={classes.label}>Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          onChange={(e)=>setUsername(e.target.value)}
          className={classes.loginInput}
          placeholder="Enter your Username"
          required
        />

        <label htmlFor="password" className={classes.label}>Password:</label>
        <input
          type="password"
          className={classes.loginInput}
          onChange={(e)=>setPassword(e.target.value)}
          id="password"
          name="password"
          placeholder="Enter your Password"
          required
        />

        <div className={classes.wrap}>
          <button className={classes.loginButton} type="submit" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default Login;
