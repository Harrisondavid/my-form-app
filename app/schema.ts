import { z } from "zod";

export const FeatureSchema = z.object({
  feature_name: z.string().min(1, "Feature name is required"),
  feature_id: z.string().min(1, "Feature ID is required"),
  duration: z.string().min(1, "Duration is required"),
  active: z.boolean(),
});

export const FormSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email(),
  gender: z.string().min(1, "Gender required"),
  address: z.string().min(1, "Address required"),
  phone: z.string().min(1, "Phone required"),
  features: z.array(FeatureSchema)
});

export type FormSchemaType = z.infer<typeof FormSchema>;
