export const ADMIN_LOGIN_PATH = "/admin/login";
export const ADMIN_PRODUCTS_PATH = "/admin/products";
export const ADMIN_CHAT_TOPICS_PATH = "/admin/chat-topics";
export const ADMIN_NEW_PRODUCT_PATH = `${ADMIN_PRODUCTS_PATH}/new`;
export const ADMIN_NEW_CHAT_TOPIC_PATH = `${ADMIN_CHAT_TOPICS_PATH}/new`;

export const adminProductPath = (id: string) => `${ADMIN_PRODUCTS_PATH}/${id}`;
export const adminChatTopicPath = (id: string) => `${ADMIN_CHAT_TOPICS_PATH}/${id}`;
