import { useState } from "react";


function LoginPage(){
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    function onLoginBtnClick(){
        if(!userName.trim())
            return;
        alert(`Hi-${userName}`);
    }
    return (
        <div>
            <div>
                <section>
                    <p>Login</p>
                    <div>
                        <label>Email Id:</label>
                        <input type="text" value={userName}
                        onChange={(event) => setUserName(event.target.value)}/>
                    </div>
                    <div>
                        <label>Password:</label>
                        <input type="password" value={password}
                        onChange={(event) => setPassword(event.target.value)}/>
                    </div>
                    <div>
                        <button type="submit" onClick={onLoginBtnClick}>Submit</button>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default LoginPage;