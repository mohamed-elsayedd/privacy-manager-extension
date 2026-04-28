function generateSAR(email, company){

    return `
Subject: GDPR Subject Access Request

Dear ${company},

I am requesting access to all personal data your organization holds about me under Article 15 of GDPR.

Please provide:

1. Categories of personal data collected
2. Purpose of processing
3. Third parties shared with
4. Retention period

Regards,
${email}
`;
}