import React from "react";
import { CardsProps } from "./types"

export const Card: React.FC<CardsProps> = ({ title , description }) => {
    return (
        <div>
            <h2>{title}</h2>
            <p>{description}</p>

        </div>
    )
}

export default Card;

