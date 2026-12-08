import z from "zod";

export const ReviewerEmailSchema = z
  .email("Enter a valid email address.")
  .max(254);

export const ReviewerLinkDomainIdsSchema = z
  .array(z.string())
  .min(1, "Choose at least one domain.");

// Which selected domain becomes the email's main button. Omitted: the primary
// when selected, else the first selected domain.
export const ReviewerLinkMainDomainIdSchema = z.string().optional();

export const ReviewerLinkMessageSchema = z.string().trim().max(1000).optional();

export const SendReviewerLinksSchema = z.object({
  projectId: z.string(),
  reviewerId: z.string(),
  email: ReviewerEmailSchema,
  domainIds: ReviewerLinkDomainIdsSchema,
  mainDomainId: ReviewerLinkMainDomainIdSchema,
  message: ReviewerLinkMessageSchema,
});

export type SendReviewerLinksInput = z.infer<typeof SendReviewerLinksSchema>;
