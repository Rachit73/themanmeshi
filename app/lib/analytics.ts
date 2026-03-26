// Analytics tracking utility

export interface FormSubmission {
  id: string;
  name: string;
  contact: string;
  occasion: string;
  category: string;
  request: string;
  timestamp: number;
  date: string;
}

export interface Visitor {
  id: string;
  timestamp: number;
  date: string;
  userAgent: string;
  referrer: string;
}

export interface Analytics {
  visitors: Visitor[];
  formSubmissions: FormSubmission[];
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Get analytics from localStorage
export const getAnalytics = (): Analytics => {
  if (typeof window === "undefined") {
    return { visitors: [], formSubmissions: [] };
  }
  const data = localStorage.getItem("manmeshi_analytics");
  return data ? JSON.parse(data) : { visitors: [], formSubmissions: [] };
};

// Storage limits - auto cleanup when exceeded
const MAX_VISITORS = 1000;
const MAX_SUBMISSIONS = 1000;

// Save analytics to localStorage with auto-cleanup
const saveAnalytics = (analytics: Analytics) => {
  if (typeof window === \"undefined\") return;
  
  // Auto-cleanup: keep only latest 1000 entries (removes oldest)
  if (analytics.visitors.length > MAX_VISITORS) {
    analytics.visitors = analytics.visitors.slice(-MAX_VISITORS);
  }
  if (analytics.formSubmissions.length > MAX_SUBMISSIONS) {
    analytics.formSubmissions = analytics.formSubmissions.slice(-MAX_SUBMISSIONS);
  }
  
  localStorage.setItem(\"manmeshi_analytics\", JSON.stringify(analytics));
};

// Track visitor
export const trackVisitor = () => {
  const analytics = getAnalytics();
  const newVisitor: Visitor = {
    id: generateId(),
    timestamp: Date.now(),
    date: new Date().toISOString(),
    userAgent: navigator.userAgent,
    referrer: document.referrer || "Direct",
  };
  analytics.visitors.push(newVisitor);
  saveAnalytics(analytics);
};

// Track form submission
export const trackFormSubmission = (formData: {
  name: string;
  contact: string;
  occasion: string;
  category: string;
  request: string;
}) => {
  const analytics = getAnalytics();
  const submission: FormSubmission = {
    id: generateId(),
    ...formData,
    timestamp: Date.now(),
    date: new Date().toISOString(),
  };
  analytics.formSubmissions.push(submission);
  saveAnalytics(analytics);
};

// Get stats
export const getStats = () => {
  const analytics = getAnalytics();
  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;
  const oneWeek = 7 * oneDay;
  const oneMonth = 30 * oneDay;

  return {
    totalVisitors: analytics.visitors.length,
    totalSubmissions: analytics.formSubmissions.length,
    todayVisitors: analytics.visitors.filter((v) => now - v.timestamp < oneDay).length,
    todaySubmissions: analytics.formSubmissions.filter((s) => now - s.timestamp < oneDay).length,
    weekVisitors: analytics.visitors.filter((v) => now - v.timestamp < oneWeek).length,
    weekSubmissions: analytics.formSubmissions.filter((s) => now - s.timestamp < oneWeek).length,
    monthVisitors: analytics.visitors.filter((v) => now - v.timestamp < oneMonth).length,
    monthSubmissions: analytics.formSubmissions.filter((s) => now - s.timestamp < oneMonth).length,
    submissionsByCategory: analytics.formSubmissions.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    submissionsByOccasion: analytics.formSubmissions.reduce((acc, s) => {
      acc[s.occasion] = (acc[s.occasion] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
  };
};

// Clear analytics (for testing)
export const clearAnalytics = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("manmeshi_analytics");
};
