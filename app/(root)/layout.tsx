
// import Footer from "../components/ui/footer";
// import Strip from "../components/ui/strip";
// import Title from "../components/ui/title";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/ui/Footer";


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="w-full h-full bg-white">
            <div className="max-w-[2000px] mx-auto">
                <div className="text-black">
                    {/* <Strip  /> */}
                    <Navbar  />
                    {/* <Title  />    */} 
                    <div className="w-full">{children}</div>
                    <Footer />
                </div>
            </div>
        </div>
    );
}