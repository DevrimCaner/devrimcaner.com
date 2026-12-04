// Page sections, in page order. Used by the top navigation and mobile menu.
export const sectionIds = ['about', 'projects', 'certificates', 'experience'];

// Localized label from navigation.sections in the locale JSON, falling back
// to the capitalized id.
export const sectionLabel = (navigation, id) =>
  navigation.sections?.[id] ?? id.charAt(0).toUpperCase() + id.slice(1);
