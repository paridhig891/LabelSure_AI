import { apiClient } from './apiClient';
import { ConsumptionLogEntry, UserFoodProduct } from '../types';

export interface ChatMessageDto {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  productId?: string;
}

export const consumerService = {
  async getProducts(): Promise<UserFoodProduct[]> {
    return apiClient.get<UserFoodProduct[]>('/products');
  },

  async scanProduct(imageUrl: string): Promise<UserFoodProduct> {
    return apiClient.post<UserFoodProduct>('/products/scan', { imageUrl });
  },

  async downloadProductPdf(productId: string, productName?: string): Promise<void> {
    const safeName = (productName || productId).toLowerCase().replace(/[^a-z0-9]+/g, '_');
    return apiClient.downloadPdf(`/products/${productId}/pdf`, `LabelSure_Report_${safeName}.pdf`);
  },

  async getNutritionLogs(): Promise<ConsumptionLogEntry[]> {
    return apiClient.get<ConsumptionLogEntry[]>('/nutrition/logs');
  },

  async addNutritionLog(entry: Omit<ConsumptionLogEntry, 'id'> & { productId?: string }): Promise<ConsumptionLogEntry> {
    return apiClient.post<ConsumptionLogEntry>('/nutrition/logs', entry);
  },

  async deleteNutritionLog(id: string): Promise<void> {
    return apiClient.delete<void>(`/nutrition/logs/${id}`);
  },

  async clearNutritionLogs(): Promise<void> {
    return apiClient.delete<void>('/nutrition/logs');
  },

  async getChatHistory(): Promise<ChatMessageDto[]> {
    return apiClient.get<ChatMessageDto[]>('/assistant/history');
  },

  async sendChatMessage(message: string, productId?: string): Promise<ChatMessageDto> {
    return apiClient.post<ChatMessageDto>('/assistant/chat', { message, productId });
  }
};
