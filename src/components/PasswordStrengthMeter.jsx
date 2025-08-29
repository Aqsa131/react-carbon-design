import React, { useState } from 'react';
import { View, ViewOff } from '@carbon/icons-react'; // Eye icons from Carbon

const PasswordStrengthMeter = () => {
    const [password, setPassword] = useState('');
    const [strength, setStrength] = useState(0);
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const calculateStrength = (pwd) => {
        let score = 0;
        if (pwd.length >= 8) score++;
        if (/[a-z]/.test(pwd)) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/\d/.test(pwd)) score++;
        if (/[^a-zA-Z0-9]/.test(pwd)) score++;
        return score;
    };

    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        setPassword(newPassword);
        setStrength(calculateStrength(newPassword));
    };

    const getStrengthColor = () => {
        if (strength <= 1) return '#da1e28'; // Red
        if (strength <= 3) return '#f1c21b'; // Yellow
        return '#24a148'; // Green
    };

    const getStrengthLabel = () => {
        if (strength <= 1) return 'Weak';
        if (strength <= 3) return 'Medium';
        return 'Strong';
    };

    return (
        <div style={{ position: 'relative' }}>
            <label
                htmlFor="password"
                style={{
                    display: 'block',
                    marginBottom: '8px',
                }}
            >
                Password
            </label>

            <div style={{ position: 'relative' }}>
                <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={handlePasswordChange}
                    placeholder="Enter password"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    style={{
                        width: '100%',
                        padding: '5px 40px 10px 10px',
                        border: isFocused ? '1px solid blue' : "none",
                        borderBottom: "1px solid gray",
                        boxSizing: 'border-box',
                        outline: 'none',
                        width: "100%",
                        backgroundColor:"#f1f1f1"

  
                    }}
                />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '10px',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                    {showPassword ? <ViewOff /> : <View />}
                </button>
            </div>

            {/* Strength Bar */}
            <div
                style={{
                    width: '100%',
                    height: '10px',
                    backgroundColor: '#e0e0e0',
                    borderRadius: '5px',
                    marginTop: '10px',
                }}
            >
                <div
                    style={{
                        width: `${(strength / 5) * 100}%`,
                        height: '100%',
                        borderRadius: '5px',
                        transition: 'width 0.3s ease-in-out',
                        backgroundColor: getStrengthColor(),
                    }}
                ></div>
            </div>

            {/* Strength Label */}
            {password && (
                <p
                    style={{
                        marginTop: '6px',
                        fontSize: '13px',
                        color: getStrengthColor(),
                        fontWeight: 'bold',
                    }}
                >
                    Strength: {getStrengthLabel()}
                </p>
            )}
        </div>


    );
};

export default PasswordStrengthMeter;