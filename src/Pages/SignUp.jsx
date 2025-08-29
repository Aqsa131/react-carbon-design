import {
    Button,
    TextInput,
} from "@carbon/react";
import { useForm, Controller } from "react-hook-form";
import { PasswordInput } from "@carbon/react";
import { Link } from "react-router-dom";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import "../../src/global.scss"

function SignUp() {
    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            // terms: false,
        },
    });

    const password = watch("password");

    const onSubmit = (data) => {
        console.log("Form Submitted", data);
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl bg-white shadow-md rounded-lg p-8 space-y-6" >
                <h2 className="text-4xl font-bold mb-4 text-center py-5">Sign Up</h2>

                <div >
                    {/* Full Name */}
                    <Controller 
                        name="fullName"
                        control={control}
                        rules={{ required: "Full Name is required" }}
                        render={({ field }) => (
                            <TextInput 
                                className=" my-5"
                                {...field}
                                id="fullName"
                                labelText="Full Name"
                                placeholder="Enter your name"
                                invalid={!!errors.fullName}
                                invalidText={errors.fullName?.message}
                            />
                        )}
                    />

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
                    {/* <Controller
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
                    /> */}
                    {/* <PasswordStrengthMeter/> */}

                    <div className="mt-5">
                        <Controller
                            name="password"
                            control={control}
                            rules={{
                                required: "my password",
                                validate: (value) =>
                                    value === password || "Passwords do not match",
                            }}
                            render={({ field }) => (
                                <PasswordStrengthMeter
                                    {...field}
                                    invalid={!!errors.password}
                                    invalidText={errors.password?.message}
                                />
                            )}
                        />
                    </div>

                    {/* Confirm Password */}
                    <div className="mt-5">
                        <Controller
                            name="confirmPassword"
                            control={control}
                            rules={{
                                required: "Confirm your password",
                                validate: (value) =>
                                    value === password || "Passwords do not match",
                            }}
                            render={({ field }) => (
                                <PasswordInput
                                    {...field}
                                    id="confirmPassword"
                                    labelText="Confirm Password"
                                    placeholder="Hellow@123"
                                    invalid={!!errors.confirmPassword}
                                    invalidText={errors.confirmPassword?.message}
                                />
                            )}
                        />
                    </div>

                    {/* Role Dropdown (Full Width) */}
                    {/* <div className="md:col-span-2">
                        <Controller
                            name="role"
                            control={control}
                            rules={{ required: "Please select a role" }}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    id="role"
                                    labelText="Select Role"
                                    invalid={!!errors.role}
                                    invalidText={errors.role?.message}
                                >
                                    <SelectItem value="" text="Choose an option" />
                                    <SelectItem value="developer" text="Developer" />
                                    <SelectItem value="designer" text="Designer" />
                                    <SelectItem value="manager" text="Manager" />
                                </Select>
                            )}
                        />
                    </div> */}

                    {/* Terms & Conditions (Full Width) */}
                    {/* <div className="md:col-span-2">
                        <Controller
                            name="terms"
                            control={control}
                            rules={{ required: "You must accept the terms" }}
                            render={({ field }) => (
                                <Checkbox
                                    id="terms"
                                    labelText="I agree to the terms and conditions"
                                    checked={field.value || false}
                                    onChange={(checked) => field.onChange(checked)}
                                />
                            )}
                        />
                        {errors.terms && (
                            <p className="text-sm text-red-600 mt-1">{errors.terms.message}</p>
                        )}
                    </div> */}

                </div>


                {/* Submit Button */}
                <div className="flex justify-between items-center">
                    <Button kind="primary" type="submit" className="text-center pl-[53px]">
                        Submit
                    </Button>
                    {/* <a href="">Aready Have an Account</a> */}
                    <Link to="/login" className="underline">Aready Have an Account</Link>
                </div>

            </form>
        </div>
    )
}

export default SignUp