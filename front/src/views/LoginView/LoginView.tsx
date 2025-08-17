"use client";

import { useAuth } from "@/context/AuthContext";
import { validateFormLogin } from "@/lib/validate";
import { login } from "@/services/authServices";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LoginView = () => {
  const router = useRouter();
  const { setUserData } = useAuth();
  return (
    <div>
      <Formik
        initialValues={{ email: "", password: "" }}
        validate={validateFormLogin}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await login(values);
            const { token, user } = response;
            setUserData({ token, user });
            router.push("/");
          } catch (error) {
            console.error("Error al iniciar sesión:", error);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ errors }) => (
          <Form className="flex flex-col gap-6 max-w-sm mx-auto bg-neutral-800 p-8 rounded-lg shadow-lg mt-8">
            <h2 className="text-2xl font-semibold text-yellow-700 mb-2 text-center">
              Iniciar sesión
            </h2>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-300" htmlFor="email">
                Email
              </label>
              <Field
                type="email"
                name="email"
                id="email"
                placeholder="example@mail.com"
                className="px-3 py-2 rounded bg-neutral-900 text-gray-100 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-sm text-red-400"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-300" htmlFor="password">
                Contraseña
              </label>
              <Field
                type="password"
                name="password"
                id="password"
                placeholder="********"
                className="px-3 py-2 rounded bg-neutral-900 text-gray-100 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-sm text-red-400"
              />
            </div>

            {/* Botón Ingresar */}
            <button
              type="submit"
              disabled={errors.password || errors.email ? true : false}
              className="w-full py-2 rounded bg-yellow-700 text-gray-100 font-medium hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              Ingresar
            </button>

            {/* Link a registro */}
            <div className="text-center mt-4">
              <p className="text-gray-300 mb-2">¿Aún no tenés cuenta?</p>
              <Link
                href="/register"
                className="inline-block px-6 py-2 bg-yellow-700 text-gray-100 rounded-lg hover:bg-yellow-600 transition-colors"
              >
                Registrar
              </Link>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginView;
