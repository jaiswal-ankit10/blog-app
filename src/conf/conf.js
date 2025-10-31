// Helper to read and sanitize Vite env vars (trim spaces and surrounding quotes)
function env(name) {
  const raw = import.meta.env[name];
  if (raw === undefined) return undefined;
  // convert to string, trim whitespace and strip surrounding single/double quotes
  return String(raw)
    .trim()
    .replace(/^['"]+|['"]+$/g, "");
}

const conf = {
  projectId: env("VITE_APPWRITE_PROJECT_ID"),
  endpoint: env("VITE_APPWRITE_ENDPOINT"),
  databaseId: env("VITE_APPWRITE_DATABASE_ID"),
  tableId: env("VITE_APPWRITE_TABLE_ID"),
  bucketId: env("VITE_APPWRITE_BUCKET_ID"),
};

// Basic runtime validation to help developers catch misformatted .env files
if (typeof conf.projectId !== "string" || conf.projectId.length === 0) {
  console.warn(
    "VITE_APPWRITE_PROJECT_ID is missing or empty. Check your .env formatting."
  );
}
if (typeof conf.endpoint !== "string" || conf.endpoint.length === 0) {
  console.warn(
    "VITE_APPWRITE_ENDPOINT is missing or empty. Check your .env formatting."
  );
}

export default conf;
