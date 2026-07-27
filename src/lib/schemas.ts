import { z } from 'zod';
import { parsePhoneNumber } from 'libphonenumber-js/min';

export const customerFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  ssn: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, "SSN must be in format XXX-XX-XXXX"),
  phone: z.string().min(1, "Phone number is required").refine((val) => {
    const parsed = parsePhoneNumber(val);
    return parsed && parsed.nationalNumber.length === 10;
  }, "Phone number must be exactly 10 digits"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(5, "Address is too short"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State name is too short"),
  zipCode: z.string().regex(/^\d{5}$/, "Invalid 5-digit ZIP code"),
});

export type CustomerFormValues = z.infer<typeof customerFormSchema>;
