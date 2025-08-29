import { Button, TextInput, } from "@carbon/react";
import { useForm, Controller } from "react-hook-form";
import { PasswordInput } from "@carbon/react";
import { Link, useNavigate } from "react-router-dom";


function Login() {
    const navigate = useNavigate()
    const {
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            userName: "",
            email: "",
            password: "",
        },
    });

    const password = watch("password");

    const onSubmit = (data) => {
        if(data.userName === "test"  && data.password === "Test123@" ){
            navigate("/")
        }
        else{
            alert("inavlid credentials")
        }
        reset()
        console.log("Form Submitted", data);
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl bg-white shadow-md rounded-lg p-8 space-y-6" >
                <h2 className="text-4xl font-bold mb-4 text-center py-5">Login</h2>

                <div >
                    {/* Full Name */}
                    <Controller
                        name="userName"
                        control={control}
                        rules={{ required: "Full Name is required" }}
                        render={({ field }) => (
                            <TextInput
                               
                                className=" my-5"
                                {...field}
                                id="userName"
                                labelText="User Name"
                                placeholder="Enter your name"
                                invalid={!!errors.userName}
                                invalidText={errors.userName?.message}
                            />
                        )}
                    />
                    {/* Password */}
                    <Controller
                        name="password"
                        control={control}
                        rules={{
                            required: "Password is required",
                            pattern: {
                                // value: /^(?=.\d)(?=.[a-z])(?=.[A-Z]).{6,}$/,
                                value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}$/,
                                message:
                                    "Must be more than 6 characters, include uppercase, lowercase, number",
                            },
                        }}
                        render={({ field }) => (
                            <PasswordInput
                                {...field}
                                id="password"
                                labelText="Password"
                                placeholder="Hellow@123"
                                invalid={!!errors.password}
                                invalidText={errors.password?.message}
                            />
                        )}
                    />
                </div>
                        <Link to="/forgotPassword">Forgot Password?</Link>
                {/* Submit Button */}
                <div className="flex justify-between items-center">
                    <Button kind="primary" type="submit" className="text-center pl-[53px]">
                        Submit
                    </Button>
                    <Link to="/signUp" className="underline">Dont have an Account?</Link>
                </div>

            </form>
        </div>
    )
}

export default Login