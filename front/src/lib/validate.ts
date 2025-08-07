import { ILoginPorps, ILoginPorpsErrors } from "@/types";
import * as Yup from 'yup';

export const validateFormLogin = ( values: ILoginPorps ) => {
         const errors: ILoginPorpsErrors = {};
         if (!values.email) {
           errors.email = 'Required';
         } else if (
           !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
         ) {
           errors.email = 'Invalid email address';
         }else if (!values.password) {
            errors.password = "Password is required"
         }
         return errors;
       }



export const validateFormRegister = Yup.object({
  email: Yup.string()
    .email('Email inválido')
    .required('El email es obligatorio'),

  password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es obligatoria'),

  name: Yup.string()
    .min(2, 'El nombre es muy corto')
    .required('El nombre es obligatorio'),

  address: Yup.string()
    .min(5, 'La dirección es muy corta')
    .required('La dirección es obligatoria'),

  phone: Yup.string()
       .required('El teléfono es obligatorio'),
});
