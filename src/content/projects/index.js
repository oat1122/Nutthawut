// The order here is the order inside each group of the project list.
// A new project needs three things: its id in this list, a file with that name in this folder,
// and its folder plan in ../folders.
const order = [
  'thana-ai',
  'erp',
  'crm',
  'tnp-stock',
  'argo',
  'colap',
  'report-seo',
  'accounting',
  'claude-team',
  'bruno-blood',
  'kids',
  'orbit',
  'siamcity',
  'production',
  'bic',
  'bidlow',
  'line-analysis',
  'rankpilot',
  'aetherlens',
  'three-d',
  'second-house',
  'deploy-vps',
];

export const projects = await Promise.all(
  order.map(async (id) => ({
    ...(await import(`./${id}.js`)).default,
    folders: (await import(`../folders/${id}.js`)).default,
  })),
);

export const projectById = (id) => {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`There is no project called "${id}"`);
  return project;
};
