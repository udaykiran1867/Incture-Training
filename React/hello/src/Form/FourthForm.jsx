import { useState } from "react";

function FourthForm() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmpassword: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const validate = () => {
        let errorList = {};

        if (!formData.email.trim()) {
            errorList.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errorList.email = "Email is invalid.";
        }

        if (formData.password.length <= 3) {
            errorList.password = "Password must be longer than 3 characters.";
        }

        if (formData.password !== formData.confirmpassword) {
            errorList.confirmpassword = "Passwords do not match.";
        }

        return errorList;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const errors = validate();
        setErrors(errors);
        if (Object.keys(errors).length === 0) {
            alert("Form submitted");
            console.log("Form data:", formData);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        name="email"
                        type="text"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

                    <input
                        name="password"
                        type="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}

                    <input
                        name="confirmpassword"
                        type="password"
                        placeholder="Confirm password"
                        value={formData.confirmpassword}
                        onChange={handleChange}
                    />
                    {errors.confirmpassword && <p style={{ color: 'red' }}>{errors.confirmpassword}</p>}
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default FourthForm;
