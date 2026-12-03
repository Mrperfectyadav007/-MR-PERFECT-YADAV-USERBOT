import type { ReactNode } from 'react';

export const metadata = {
  title: 'MR. PERFECT YADAV USERBOT',
  description: 'Private Telegram automation dashboard'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body style={{margin:0,fontFamily:'Arial, sans-serif',background:'#0b1020',color:'#f5f7ff'}}>{children}</body></html>;
}
