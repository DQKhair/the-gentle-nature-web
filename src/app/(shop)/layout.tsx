import { getChatSuggestions } from "@/features/chat/api/chatData";
import { ChatWidget } from "@/features/chat/components/ChatWidget";
import { CartProvider } from "@/features/shop/components/CartContext";
import { Footer } from "@/features/shop/components/Footer";
import { Header } from "@/features/shop/components/Header";
import { MotionProvider } from "@/features/shop/components/MotionProvider";

/** Shared shell for every storefront page, so the cart survives navigation. */
export default async function ShopLayout({ children }: LayoutProps<"/">) {
  const chatSuggestions = await getChatSuggestions();
  return (
    <MotionProvider>
      <CartProvider>
        <Header />
        {children}
        <Footer />
        <ChatWidget suggestions={chatSuggestions} />
      </CartProvider>
    </MotionProvider>
  );
}
