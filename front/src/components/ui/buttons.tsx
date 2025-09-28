import React, { FC } from "react";

interface ButtonsProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string,
    variant?: 'primary' | 'secondary' | 'tertiary';
}

const Button: FC<ButtonsProps> = {( label = 'Soy un boton', variant = 'primary', ...props)} => {
    return <button {...props} className={`${variant === 'primary' && "#616247"} ${variant === 'secondary' && "#DAA03D"} ${variant === "tertiary" && "#335c67"}`}>{label}</button>;
};

export default Button;