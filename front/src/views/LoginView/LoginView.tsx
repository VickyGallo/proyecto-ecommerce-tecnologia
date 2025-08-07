'use client'

import { validateFormLogin } from '@/lib/validate';
import { Formik, Form, Field, ErrorMessage } from 'formik';

const LoginView = () => {
  return (
   <div>
     <h1>Login to TECH Ecommerce</h1>
     <Formik
       initialValues={{ email: '', password: '' }}
       validate={validateFormLogin}
       onSubmit={(values) => {
console.log("Submit Exitoso", values)
       }}
     >
        {({ errors}) => (
         <Form>
            <label>Email:</label>
           <Field type="email" name="email" placeholder= "example@mail.com" />
           <ErrorMessage name="email" component="div" />
           <label>Password:</label>
           <Field type="password" name="password" placeholder= "********"/>
           <ErrorMessage name="password" component="div" />
           <button type="submit" disabled={errors.password || errors.email ? true : false}>
             Submit
           </button>
         </Form>
       )}
       
     </Formik>
   </div>
         )
}

export default LoginView