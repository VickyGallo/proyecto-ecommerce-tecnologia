import Container from "@/components/layout/container";
import Footer from "@/components/layout/footer/footer";
import Navbar from "@/components/layout/navbar/navbar";
import React, { FC } from "react"

interface LayoutMainViewProps { 
    children: React.ReactNode;

}

const LayoutMainViews: FC<LayoutMainViewProps> = ({children}) => {
    return (
    <>
    <Navbar />
    <Container>
    {children}
    </Container>
    <Footer />
    </>);
};

export default LayoutMainViews;

