import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'CampusConnect — Discover. Participate. Connect.',description:'One platform for every campus opportunity.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
