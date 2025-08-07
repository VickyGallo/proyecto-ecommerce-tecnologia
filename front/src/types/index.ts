export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
}
export interface ICategory {
  id: number;
  name: string;
}
// export enum eRole {
//   ADMIN = "admin",
//   USER = "user",
// }
// export interface IUser {
//   id: number;
//   name: string;
//   email: string;
//   address: string;
//   phone: string;
//   role: eRole;
//   orders: IOrder[];
// }

// export interface IOrder {
//   id: number;
//   status: string;
//   date: Date;
//   user: IUser;
//   products: IProduct[];
// }
export interface IRegisterProps {
  name: string;
  email: string;
  password: string;
  address: string;
  phone: string;
}

export interface ILoginPorps  {
  email: string;
  password: string;
}

export interface ILoginPorpsErrors  {
  email?: string;
  password?: string;
}

// export interface IUserSession {
//   token: string;
//   user: IUser
//   id: number
// }

export interface IOrder {
  userId: number;
  status: string; 
  date: Date;
  products: IProduct[];
}

export interface IUserSession {
  token: string;
  user: {
    id: number;
     name: string;
  email: string;
   address: string;
  phone: string;
  }
}