import { apiClient } from './apiClient';
import { InspectionRecord, InspectorReview, DeclarationItem } from '../types';

export interface CreateInspectionPayload {
  productName: string;
  brand: string;
  category: string;
  batchNumber?: string;
  claimedNetWeight?: string;
  sampleLocation: string;
  images: {
    pdpImage: string;
    rearImage?: string;
    sideImage?: string;
  };
  inspectorNotes?: string;
}

export const inspectionService = {
  async getInspections(query?: {
    search?: string;
    status?: string;
    category?: string;
    page?: number;
    limit?: number;
  }): Promise<{ inspections: InspectionRecord[]; total: number }> {
    return apiClient.get<{ inspections: InspectionRecord[]; total: number }>(
      '/inspections',
      query as Record<string, string>
    );
  },

  async getInspectionById(id: string): Promise<InspectionRecord | null> {
    return apiClient.get<InspectionRecord>(`/inspections/${id}`);
  },

  async createInspection(payload: CreateInspectionPayload): Promise<InspectionRecord> {
    return apiClient.post<InspectionRecord>('/inspections', payload);
  },

  async submitReview(inspectionId: string, review: InspectorReview): Promise<InspectionRecord | null> {
    return apiClient.post<InspectionRecord>(`/inspections/${inspectionId}/review`, review);
  },

  async updateDeclaration(
    inspectionId: string,
    declarationId: string,
    updatedData: Partial<DeclarationItem>
  ): Promise<DeclarationItem | null> {
    return apiClient.put<DeclarationItem>(
      `/inspections/${inspectionId}/declarations/${declarationId}`,
      updatedData
    );
  },

  async downloadCertificatePdf(inspectionId: string): Promise<void> {
    return apiClient.downloadPdf(`/inspections/${inspectionId}/pdf`, `LabelSure_Certificate_${inspectionId}.pdf`);
  }
};
