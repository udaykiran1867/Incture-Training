import { useState } from "react";

function ThirdForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: ''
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
        if (!formData.name.trim()) {
            errorList.name = "Name is required.";
        }
        if (!formData.email.trim()) {
            errorList.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errorList.email = "Email is invalid.";
        }
        return errorList;              
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const errors = validate();
        setErrors(errors);
        if (Object.keys(errors).length === 0) {
            alert("Form submitted:", formData);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        name="name"
                        type="text"
                        placeholder="Enter name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

                    <input
                        name="email"
                        type="text"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default ThirdForm;
