# EmailJS setup

1. emailjs.com > Email Services > add your Gmail (or other) service. Copy the Service ID.
2. Email Templates > Create New Template > **Code Editor**. Make two templates:
   - `1-notification-template.html` (required): set To Email, From Name, Reply To and Subject as written in the comment at the top of the file.
   - `2-autoreply-template.html` (optional): confirmation email to the visitor.
3. Account > General: copy the Public Key.
4. Fill `.env.local` (restart `npm run dev` afterwards):

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxx
NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=template_yyy   # optional
```

Add the same variables in Vercel > Project > Settings > Environment Variables.

## Variables the form sends
Template 1: kind, from_name, reply_to, subject, message, project_type, budget, timeline, submitted_at
(project_type, budget and timeline are "-" for general messages)
Template 2: to_name, reply_to, kind, subject
