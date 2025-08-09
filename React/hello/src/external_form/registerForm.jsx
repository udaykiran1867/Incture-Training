import { useFormik } from 'formik';
import * as Yup from 'yup';

const Checkform = () => {
  const formik = useFormik({
    validationSchema: Yup.object({
      name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required('Name is required'),
      email: Yup.string()
      .matches(/^[\w-\.]+@([\w-]+\.)+com$/, 'Email must be a valid .com address')
      .required('Email is required'),
      password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
      confirmpassword: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref('password')], 'Passwords must match'),
      gender: Yup.string()
      .required("Gender is required"),
      terms: Yup.boolean()
      .oneOf([true], 'You must accept the terms and conditions'),
      skills: Yup.array()
      .min(1, 'Please select at least one skill')
    }),
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmpassword: '',
      gender: '',
      terms: false,
      skills: []
    },
    onSubmit: (values) => {
      alert("Form submitted successfully!");
    }
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div>
        <h2>Register Form</h2>
        <label>Name : </label>
        <input type="text" name="name" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.name} />
        {formik.touched.name && formik.errors.name && <div style={{ color: 'red' }}>{formik.errors.name}</div>}
      </div>

      <div>
        <label>Email : </label>
        <input type="email" name="email" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email} />
        {formik.touched.email && formik.errors.email && <div style={{ color: 'red' }}>{formik.errors.email}</div>}
      </div>

      <div>
        <label>Password : </label>
        <input type="password" name="password" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password} />
        {formik.touched.password && formik.errors.password && <div style={{ color: 'red' }}>{formik.errors.password}</div>}
      </div>

      <div>
        <label>Confirm Password : </label>
        <input type="password" name="confirmpassword" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.confirmpassword} />
        {formik.touched.confirmpassword && formik.errors.confirmpassword && <div style={{ color: 'red' }}>{formik.errors.confirmpassword}</div>}
      </div>

      <div>
        <label>Gender : </label>
        <label>
          <input type="radio" name="gender" value="male" onChange={formik.handleChange} />
          Male
        </label>
        <label>
          <input type="radio" name="gender" value="female" onChange={formik.handleChange} />
          Female
        </label>
        {formik.touched.gender && formik.errors.gender && <div style={{ color: 'red' }}>{formik.errors.gender}</div>}
      </div>

     <div>
  <label>Select your skills:</label>
  <select
    name="skills"
    
    value={formik.values.skills}
    onChange={(e) => {
      const selected = Array.from(e.target.selectedOptions, (option) => option.value);
      formik.setFieldValue("skills", selected);
    }}
    onBlur={formik.handleBlur}
  >
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="JavaScript">JavaScript</option>
  </select>
  {formik.touched.skills && formik.errors.skills && (
    <div style={{ color: 'red' }}>{formik.errors.skills}</div>
  )}
</div>


      <div>
        <label>
          <input type="checkbox" name="terms" checked={formik.values.terms} onChange={formik.handleChange} />
          I agree to the terms and conditions
        </label>
        {formik.touched.terms && formik.errors.terms && <div style={{ color: 'red' }}>{formik.errors.terms}</div>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default Checkform;
