import { z } from 'zod';

// API Response Shapes
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

// Inquiry Submission Schema (Public)
export const CreateInquirySchema = z.object({
  businessSlug: z.string().min(1, 'Business is required'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  source: z.string().default('website'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  estimatedBudget: z.number().optional(),
});

export type CreateInquiryInput = z.infer<typeof CreateInquirySchema>;

// Inquiry Update Schema
export const UpdateInquirySchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'QUOTED', 'CONVERTED', 'LOST']).optional(),
  aiPriority: z.number().min(1).max(5).optional(),
  aiSummary: z.string().optional(),
  aiDraftReply: z.string().optional(),
});

// Inquiry Conversion Schema
export const ConvertInquirySchema = z.object({
  title: z.string().min(3, 'Booking title is required'),
  eventType: z.string().min(2, 'Event type is required'),
  eventDate: z.string().optional(),
  totalAmount: z.number().min(0, 'Amount must be positive'),
  notes: z.string().optional(),
});

// Booking Update Schema
export const UpdateBookingSchema = z.object({
  status: z.enum(['CONFIRMED', 'IN_PROGRESS', 'DELIVERED', 'CANCELLED']).optional(),
  title: z.string().optional(),
  notes: z.string().optional(),
  totalAmount: z.number().optional(),
  eventDate: z.string().optional(),
});

// Deliverable Schema
export const CreateDeliverableSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  fileType: z.enum(['gallery_link', 'zip_archive', 'figma_board', 'video_4k', 'document']),
  s3Key: z.string().min(1, 'File key or link is required'),
  fileSizeBytes: z.number().optional(),
});

// Invoice Creation Schema
export const CreateInvoiceSchema = z.object({
  subtotal: z.number().min(0, 'Subtotal must be positive'),
  taxPercent: z.number().default(18), // 18% GST default in India
  discount: z.number().default(0),
  dueDateDays: z.number().default(14),
});

// Draft Reply Prompt Schema
export const GenerateDraftReplySchema = z.object({
  tone: z.enum(['warm_emotive', 'professional_direct', 'creative_punchy']).default('professional_direct'),
  customInstructions: z.string().optional(),
});

// User Session Definition
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'STAFF';
  businessId: string;
  businessName: string;
  businessSlug: string;
}
