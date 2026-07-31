import React, { use, useState } from "react";
import { Button } from "flowbite-react";
import { HiUser } from "react-icons/hi";
import {
  GoogleloginUserAPI,
  loginUserAPI,
  registerUserAPI,
} from "../services/allAPIs";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {
  console.log(register);

  // create state to hold user data

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleRegister = async () => {
    console.log(userData);
    if (!userData.username || !userData.email || !userData.password) {
      toast.warning("please fill the all fields", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else {
      //call register user api
      try {
        const response = await registerUserAPI(userData);
        console.log(response);
        if (response.status == 201) {
          toast.success("Registration successfully", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });

          // set empty state values after registation done
          setUserData({ username: "", email: "", password: "" });

          setTimeout(() => {
            navigate("/login");
          }, 4000);
        } else {
          toast.error("User already existing...", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });

          console.log(response.response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleLogin = async () => {
    if (!userData.email || !userData.password) {
      toast.warning("please fill the all fields", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else {
      try {
        const response = await loginUserAPI(userData);
        console.log(response);
        if (response.status == 201) {
          sessionStorage.setItem(
            "userDetails",
            JSON.stringify(response.data.user));
           sessionStorage.setItem(
            "token",
            JSON.stringify(response.data.token));
          
          toast.success("Login successfully", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });

          if (response.data?.user?.role == "BookStoreAdmin") {
            setTimeout(() => {
              navigate("/admin-home");
            }, 4000);
          } else {
            setTimeout(() => {
              navigate("/");
            }, 4000);
          }

          // set empty state values after registation done
          setUserData({ email: "", password: "" });
        } else {
          toast.error("Invalid user details", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });

          console.log(response.response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    console.log("google login", credentialResponse);
    const decode = jwtDecode(credentialResponse.credential);
    console.log(decode);

    const response = await GoogleloginUserAPI({
      email: decode.email,
      password: "google",
      username: decode.name,
      profile: decode.picture,
    });
    console.log(response);
    if (response.status == 200) {
      sessionStorage.setItem("userDetails", JSON.stringify(response.data.user));
           sessionStorage.setItem(
            "token",
            JSON.stringify(response.data.token));
      toast.success("Login successfully", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      setTimeout(() => {
        navigate("/");
      }, 4000);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: ` url('https://images.unsplash.com/photo-1597705790378-e30f4c18e427?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1229')`,
      }}
    >
      <div className="relative z-10 w-full max-w-md px-4">
        <h1 className="text-4xl font-serif text-center mb-6 text-gray-800 tracking-wide">
          BOOK STORE
        </h1>

        <div className="bg-[#1e293b] rounded-lg shadow-2xl p-8">
          <div className="flex justify-center mb-6">
            <div className="w-18 h-18 rounded-full border-2 border-white flex items-center justify-center">
              <HiUser className="w-8 h-8 text-white" />
            </div>
          </div>

          {register ? (
            <h2 className="text-2xl font-light text-white text-center mb-6">
              Register
            </h2>
          ) : (
            <h2 className="text-2xl font-light text-white text-center mb-6">
              Login
            </h2>
          )}

          <form className="space-y-4">
            {register && (
              <div
                className="flex items-center justify-center"
                style={{ marginTop: "30px" }}
              >
                <input
                  type="text"
                  style={{
                    backgroundColor: "white",
                    width: "340px",
                    height: "30px",
                  }}
                  placeholder="Username"
                  onChange={(e) =>
                    setUserData({ ...userData, username: e.target.value })
                  }
                />
              </div>
            )}

            <div
              className="flex items-center justify-center"
              style={{ marginTop: "40px" }}
            >
              <input
                type="text"
                style={{
                  backgroundColor: "white",
                  width: "340px",
                  height: "30px",
                }}
                placeholder="Email Id"
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
              />
            </div>

            <div
              className="flex items-center justify-center"
              style={{ marginTop: "40px" }}
            >
              <input
                type="text"
                style={{
                  backgroundColor: "white",
                  width: "340px",
                  height: "30px",
                }}
                placeholder="Password"
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }
              />
            </div>

            {register ? (
              <Button
                type="button"
                className="w-full bg-green-700! hover:bg-green-800 ! "
                size="lg"
                onClick={handleRegister}
              >
                Register
              </Button>
            ) : (
              <Button
                type="button"
                className="w-full bg-green-700! hover:bg-green-800 ! "
                size="lg"
                onClick={handleLogin}
              >
                Login
              </Button>
            )}

            <div>
              <GoogleLogin
                onClick={() => handleGoogleLogin(credentialResponse)}
                onSuccess={(credentialResponse) => {
                  console.log(credentialResponse);
                  handleGoogleLogin(credentialResponse);
                  //creditialresponse decode => JWT DECODE
                }}
                onError={() => {
                  console.log("Login Failed");
                }}
              />
            </div>

            {/* Login Link */}
            {register ? (
              <div className="text-center mt-5">
                <p className="text-gray-100 text-sm">
                  Already have an account?{" "}
                  <a
                    href="/login"
                    className="text-green-500 hover:text-green-500 font-medium"
                  >
                    Login
                  </a>
                </p>
              </div>
            ) : (
              <div className="text-center mt-5">
                <p className="text-gray-100 text-sm">
                  Don't have an account?{" "}
                  <a
                    href="/register"
                    className="text-green-700 hover:text-green-800 font-medium"
                  >
                    Register
                  </a>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default Auth;
