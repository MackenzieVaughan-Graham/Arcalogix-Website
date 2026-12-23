Arcalogix website inquiry email

From your Arcalogix-Website project folder in VS Code, copy the extracted
arcalogix-inquiry-email.patch into the project root and run:

    git apply --check arcalogix-inquiry-email.patch
    git apply arcalogix-inquiry-email.patch
    npm run build

After reviewing the changes, commit and push the three changed source files
to the branch Vercel uses for production.

In the Vercel marketing website project, confirm RESEND_API_KEY is present
in Production. The inquiry form uses CONTACT_EMAIL_FROM if set, then the
existing ABOUT_CONTACT_FROM_EMAIL, then the fallback
Arcalogix Website <website@notifications.arcalogix.com>. The selected
sender must be on a verified Resend domain allowed by the key.

After deployment, submit a clearly labelled test from Discuss your spatial
data on the SIM Project page. Confirm the new row in Supabase's
enterprise_inquiries table, the New Arcalogix website inquiry entry under
Resend Emails, and receipt at sales@arcalogix.com. Reply should address the
email entered in the form.

Existing inquiries are available in Supabase Table Editor under
enterprise_inquiries. If Resend rejects a new notification, the inquiry
remains saved in Supabase and the website function logs the failure.
