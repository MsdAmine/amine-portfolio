// Retained professional destinations from the existing V2 and V3 Contact pages.
// Availability remains in the shared owner-reviewed profile; no new contacts,
// employment status or response-time promises are inferred.
export const contact = {
  email: "moussaid.amine19@gmail.com",
  subject: "PFE opportunity — February 2027",
  linkedIn: "https://www.linkedin.com/in/amine-msd/",
  github: "https://github.com/MsdAmine",
  cv: "/cv/Amine-Moussaid-CV.pdf",
  start: "2027-02",
  month: "February",
  year: "2027",
};

export const contactEmailHref = `mailto:${contact.email}?subject=${encodeURIComponent(contact.subject)}`;
