import Navbar from "@/components/Navbar";

export default function MarketplaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <div className="flex-grow flex flex-col relative">
        {children}
      </div>
    </>
  );
}