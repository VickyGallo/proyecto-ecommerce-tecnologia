'use client'


import { validateFormRegister } from '@/lib/validate';
import { register } from '@/services/authServices';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from "next/navigation"


const RegisterView = () => {
  const router = useRouter()
  return (
   <div>
     <Formik
       initialValues={{ email: '', password: '', name: '', address: '', phone: '' }}
       validationSchema={validateFormRegister}
       onSubmit={async (values, { setSubmitting }) => {
          try {
            await register(values)
            router.push("/login") // 👈 Redirige al login tras registro exitoso
          } catch (error) {
            console.error("Error al registrar:", error)
          } finally {
            setSubmitting(false)
          }
        }}
     >
        {() => (
          
        <div className="pt-8 pb-8"> 
          <Form className="w-full max-w-md mx-auto bg-neutral-700 p-6 sm:p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-yellow-600 mb-6 text-center">Registro</h2>
            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Email:</label>
              <Field
                type="email"
                name="email"
                placeholder="example@mail.com"
                className="w-full px-3 py-2 rounded bg-neutral-800 text-gray-100 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <ErrorMessage name="email" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Password:</label>
              <Field
                type="password"
                name="password"
                placeholder="********"
                className="w-full px-3 py-2 rounded bg-neutral-800 text-gray-100 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <ErrorMessage name="password" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Name:</label>
              <Field
                type="text"
                name="name"
                placeholder="John Doe"
                className="w-full px-3 py-2 rounded bg-neutral-800 text-gray-100 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <ErrorMessage name="name" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-300 mb-1">Address:</label>
              <Field
                type="text"
                name="address"
                placeholder="Calle 1234"
                className="w-full px-3 py-2 rounded bg-neutral-800 text-gray-100 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <ErrorMessage name="address" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <div className="mb-6">
              <label className="block text-gray-300 mb-1">Phone:</label>
              <Field
                type="text"
                name="phone"
                placeholder="11-32165478"
                className="w-full px-3 py-2 rounded bg-neutral-800 text-gray-100 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <ErrorMessage name="phone" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded bg-yellow-600 text-gray-100 font-semibold hover:bg-gray-500 transition-colors"
            >
              Submit
            </button>
          </Form>
        </div>
       )}
       
     </Formik>
   </div>
         )
}

export default RegisterView