// Owner-approved, unedited one-page PDFs. English is the primary download;
// French remains directly available without a menu or language-setting change.
export const cvVersions = [
  { language: "en", label: "English", filename: "Amine_Moussaid_EN.pdf" },
  { language: "fr", label: "Français", filename: "Amine_Moussaid_FR.pdf" },
].map(version => ({ ...version, href: `/exhibition/cv/${version.filename}` }));
