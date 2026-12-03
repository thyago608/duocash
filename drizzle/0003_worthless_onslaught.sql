ALTER TABLE "expense_lines" ADD COLUMN "payment_method" text;
--> statement-breakpoint
UPDATE "allocation_buckets" SET "name" = 'Pagamento antecipado de dívidas' WHERE lower("name") = 'amortização antecipada';
