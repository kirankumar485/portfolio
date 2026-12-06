import "./globals.css";
import { Unbounded, Inter } from "next/font/google";
const display = Unbounded({ subsets:["latin"], variable:"--font-display" });
const body = Inter({ subsets:["latin"], variable:"--font-body" });
export const metadata = { title:"Kiran Yadav — Full Stack Developer & Creative Technologist", description:"Scalable products, interactive web experiences and AI-powered solutions." };
export default function RootLayout({ children }:{children:React.ReactNode}) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body className="font-body">{children}</body></html>;
}
