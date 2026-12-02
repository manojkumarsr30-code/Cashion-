import "./globals.css";
import StoreProvider from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToastProvider from "@/components/ToastProvider";
import AnnouncementBar from "@/components/AnnouncementBar";

export const metadata = {
  title: "Cashion Cloud Kitchen",
  description: "Fresh, comforting food delivered from Cashion Cloud Kitchen.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <ToastProvider>
            <AnnouncementBar />
            <Header />
            <main>{children}</main>
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
