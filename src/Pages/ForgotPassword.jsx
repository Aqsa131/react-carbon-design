import { Button, TextInput, } from "@carbon/react";
import { useForm, Controller } from "react-hook-form";
import { PasswordInput } from "@carbon/react";
import { Link, useNavigate } from "react-router-dom";


function ForgotPassword() {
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
        console.log("Form Submitted", data);
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl bg-white shadow-md rounded-lg p-8 space-y-6" >
                <h2 className="text-4xl font-bold mb-4 text-center py-5">Reset Password</h2>

                <div >
                    {/* Email */}
                    <Controller
                        name="email"
                        control={control}
                        rules={{
                            required: "Email is required",
                            pattern: {
                                value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                                message: "Invalid email format",
                            },
                        }}
                        render={({ field }) => (
                            <TextInput
                                className="my-5"
                                {...field}
                                id="email"
                                labelText="Email "
                                type="email"
                                placeholder="@example.com"
                                invalid={!!errors.email}
                                invalidText={errors.email?.message}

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
                        
                {/* Submit Button */}
                <div className="flex justify-between items-center">
                    <Button kind="primary" type="submit" className="text-center pl-[53px]">
                        Reset Password
                    </Button>
                </div>

            </form>
        </div>
    )
}

export default ForgotPassword