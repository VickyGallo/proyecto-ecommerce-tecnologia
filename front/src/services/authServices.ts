import { ILoginPorps, IRegisterProps } from "@/types";


const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function register(userData: IRegisterProps) {
try {
const response = await fetch(`${APIURL}/users/register`, {
    method: "POST",
    headers: {
        "Content-type": "application/json"
    },
    body: JSON.stringify(userData)
})
const parsedResponse = await response.json();

if (parsedResponse.name) {
  alert("El usuario se registró con éxito");
  return parsedResponse; 
} else {
  alert("Falló el registro");
  return null;
}

}catch (error: any) {
    alert("Fallo al registrar el usuario" + error)
    throw new Error(error)
}
    
}

export async function login(userData: ILoginPorps) {
try {
const response = await fetch(`${APIURL}/users/login`, {
    method: "POST",
    headers: {
        "Content-type": "application/json"
    },
    body: JSON.stringify(userData)
})
const parsedReponse = await response.json()
if (parsedReponse.login) {
    alert ("Usuario logueado con exito")
    return parsedReponse;
}else {
    alert("Fallo al loguear el usuario")
}

}catch (error: any) {
    alert("Fallo al loguear el usuario" + error)
    throw new Error(error)
}
    
}