import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import client from "../axiosGlobals/axiosGlobals";
import toast from "react-hot-toast";
import {useNavigate} from "react-router-dom";
import {useAuth} from '../contextAPI/UserProvider';


const registerSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
        password: Yup.string()
        .min(6, "Min 6 characters")
        .required("Password is required"),
    });

    const loginSchema = Yup.object({
        
        email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
        password: Yup.string()
        .min(6, "Min 6 characters")
        .required("Password is required"),
    });

    const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const navigate = useNavigate();
    const {setUser} = useAuth();

    // register request 
    let {mutate: register, isError ,isPending:registerPending} = useMutation({
        mutationKey : ['register'],
        mutationFn : async (data)=> await client.post("/register", data),
        onSuccess : (data)=> {
            toast.success("Registration successful")
            navigate("/");
            localStorage.setItem("userToken", data.data.data.token)
            console.log(data.data.data)
            setUser(data.data.data)
        },

        onError : ()=> {
            toast.error("Registration failed")
        }
    })

    // login request
    let {mutate: login ,isPending:loginPending} = useMutation({
        mutationKey : ['login'],
        mutationFn : async (data)=> await client.post("/login", {password: data.password, email: data.email}),
        onSuccess : (data)=> {
            toast.success("Login successful")
            navigate("/");
            localStorage.setItem("userToken", data.data.data.token)
            console.log(data.data.data)
            setUser(data.data.data)
        },

        onError : ()=> {
            toast.error("Login failed")
        }
    })

    const formik = useFormik({
        initialValues: {
        name: "",
        email: "",
        password: "",
        },
        enableReinitialize: true,
        validationSchema: isRegister ? registerSchema : loginSchema,
        onSubmit: (values) => {
        if (isRegister) {
            console.log("Register Data:", values);
            register(values)
        } else {
                console.log("Login Data:", values);
                login({password: values.password, email: values.email})
            }
        },
    });



    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-lg shadow w-[350px]">
            <h2 className="text-2xl font-bold mb-4 text-center">
            {isRegister ? "Register" : "Login"}
            </h2>

            <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">
            
            {/* Name (Register only) */}
            {isRegister && (
                <div>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    className="w-full border p-2 rounded"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.name && formik.errors.name && (
                    <p className="text-red-500 text-sm">{formik.errors.name}</p>
                )}
                </div>
            )}

            {/* Email */}
            <div>
                <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border p-2 rounded"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
                )}
            </div>

            {/* Password */}
            <div>
                <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full border p-2 rounded"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm">
                    {formik.errors.password}
                </p>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
                {isRegister ? registerPending ? 'wait...' : 'Register' : loginPending ? 'wait...' : 'Login'}
            </button>
            </form>

            {/* Switch */}
            <p className="text-center mt-4 text-sm">
            {isRegister ? "Already have an account?" : "Don't have an account?"}
            <span
                className="text-blue-500 cursor-pointer ml-1"
                onClick={() => {
                setIsRegister(old => !old);
                formik.resetForm();
                }}
            >
                {isRegister ? "Login" : "Register"}
            </span>
            </p>
        </div>
        </div>
    );
    };

    export default Login;