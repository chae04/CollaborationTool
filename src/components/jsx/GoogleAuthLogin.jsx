import { GoogleLogin } from "@react-oauth/google";

const GoogleAuthLogin = () => {
    return (
        <div style={{
            width: "50%",
            height: "40px",
            backgroundColor: "white",
            borderRadius: "7px",
            margin: "1px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "center"
        }}>
            <GoogleLogin
                onSuccess={(credentialResponse) => {
                    console.log(credentialResponse);
                }}
                onError={() => {
                    console.log("구글로그인 실패");
                }}
                useOneTap
                width={340}
            />
        </div >
    )
}

export default GoogleAuthLogin;