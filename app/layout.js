import './globals.css';
export const metadata = { title: 'HERD LIVE — Livestock Auction Marketplace', description: 'Multi-region livestock auctions. East Africa, Africa, and global markets with live price ranges.' };
export default function RootLayout({ children }) {
  return <html lang="en"><body className="bg-herd-deep text-white antialiased">{children}</body></html>;
}
