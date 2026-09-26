export const initialProjects = [
  {
    id: 1,
    projectName: "E-Commerce Platform Redesign",
    clientName: "Apex Retailers Ltd",
    projectUrl: "https://apexretail.shop",
    category: "Web Development",
    budget: 12500,
    quantity: 3,
    status: "Pending",
    favorite: false,
  },
  {
    id: 2,
    projectName: "AI Workflow Automation Bot",
    clientName: "NovaGen AI Labs",
    projectUrl: "https://novagen-flow.io",
    category: "AI & ML",
    budget: 18000,
    quantity: 1,
    status: "Pending",
    favorite: false,
  },
];

export const getDomain = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};
