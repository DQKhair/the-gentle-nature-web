import { ConsultDialog } from "@/features/consult/components/ConsultDialog";
import { ConsultProvider } from "@/features/consult/components/ConsultContext";
import { getChatSuggestions } from "@/features/chat/api/chatData";
import { ChatWidget } from "@/features/chat/components/ChatWidget";
import { FavoritesProvider } from "@/features/shop/components/FavoritesContext";
import { Footer } from "@/features/shop/components/Footer";
import { Header } from "@/features/shop/components/Header";
import { MotionProvider } from "@/features/shop/components/MotionProvider";

/** Shared shell for every storefront page, so the favorites survive navigation. */
export default async function ShopLayout({ children }: LayoutProps<"/">) {
  const chatSuggestions = await getChatSuggestions();
  return (
    <MotionProvider>
      <FavoritesProvider>
        <ConsultProvider>
          <Header />
          {children}
          <Footer />
          <ChatWidget suggestions={chatSuggestions} />
          <ConsultDialog />
        </ConsultProvider>
      </FavoritesProvider>
    </MotionProvider>
  );
}
