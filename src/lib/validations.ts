import { z } from "zod";

export const AdmissionEnquirySchema = z.object({
  parentName: z.string().min(2, "Parent or Guardian Name must be at least 2 characters"),
  studentName: z.string().min(2, "Student Name must be at least 2 characters"),
  classApplied: z.string().min(1, "Please select the class applying for"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  prevSchool: z.string().optional().or(z.literal("")),
  city: z.string().default("Dewas"),
  message: z.string().max(1000, "Message cannot exceed 1000 characters").optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "You must consent to receive admission updates from the school" }),
  }),
});

export const LoginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const FacultySchema = z.object({
  name: z.string().min(2, "Faculty name is required"),
  designation: z.string().min(2, "Designation is required"),
  department: z.string().min(2, "Department is required"),
  qualification: z.string().min(2, "Qualification is required"),
  subjects: z.string().min(2, "Subjects taught are required"),
  photoUrl: z.string().optional().or(z.literal("")),
  experience: z.string().optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const NoticeSchema = z.object({
  title: z.string().min(3, "Notice title is required"),
  category: z.string().default("General"),
  content: z.string().min(5, "Notice details are required"),
  isPinned: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  expiryDate: z.string().optional().nullable(),
});

export const DisclosureRecordSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  sectionCode: z.string().min(1, "Section Code is required"),
  sectionTitle: z.string().min(3, "Section Title is required"),
  contentJson: z.string(),
  notes: z.string().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
});

