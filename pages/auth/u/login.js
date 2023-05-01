import Head from "next/head";
import LoginForm from "../../../components/LoginForm";

const Login = () => {

        return (  
            <div className="className">
                <Head>
                    <title>Login </title>
                </Head>
                    <h1>Login Here</h1>
                    <div className="container">
                        <div className="loginform">
                            <LoginForm />
                        </div>
                    </div>
            </div>
        )
}

export default Login;