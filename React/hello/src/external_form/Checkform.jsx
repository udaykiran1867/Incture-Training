import { useForm } from 'react-hook-form';

const RegistrationForms = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    alert("Registration successful:\n" + JSON.stringify(data, null, 2));
  };

  const password = watch("password");

  return (
    <div style={{ maxWidth: '500px' }}>
      <h2>Registration Form:</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '15px' }}>
          <label>Name: </label>
          <input
            type="text"
            {...register("name", { required: "Name is required", minLength: {
                value: 3,
                message: "Name must be atleast 3 characters"
              }})}
          />
          {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Email: </label>
          <input
            type="text"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format"
              }
            })}
          />
          {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password: </label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              }
            })}
          />
          {errors.password && <p style={{ color: 'red' }}>{errors.password.message}</p>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Confirm Password: </label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: value => value === password || "Passwords do not match"
            })}
          />
          {errors.confirmPassword && <p style={{ color: 'red' }}>{errors.confirmPassword.message}</p>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Gender: </label>
          <div>
            <label><input type="radio" value="Male" {...register("gender", { required: "Gender is required" })}/> Male</label>
            <label><input type="radio" value="Female" {...register("gender", { required: "Gender is required" })}/> Female</label>
          </div>
          {errors.gender && <p style={{ color: 'red' }}>{errors.gender.message}</p>}
        </div>

       <div style={{ marginBottom: '15px' }}>
  <label>Select your skills:</label>
  <select
   
    {...register("skills")}
   
  >
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="JavaScript">JavaScript</option>
    
  </select>
</div>


        <div style={{ marginBottom: '15px' }}>
          <label>
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must accept the terms and conditions"
              })}
            /> I agree to the Terms and Conditions
          </label>
          {errors.terms && <p style={{ color: 'red' }}>{errors.terms.message}</p>}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default RegistrationForms;
