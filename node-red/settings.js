const adminUser = process.env.NODE_RED_ADMIN_USER;
const adminPass = process.env.NODE_RED_ADMIN_PASS;
const hasAdminAuth = Boolean(adminUser && adminPass);
let adminAuth;

if (hasAdminAuth) {
  try {
    const bcrypt = require("bcryptjs");
    adminAuth = {
      type: "credentials",
      users: [
        {
          username: adminUser,
          password: bcrypt.hashSync(adminPass, 10),
          permissions: "*",
        },
      ],
    };
  } catch (err) {
    adminAuth = undefined;
  }
}

module.exports = {
  flowFile: "flows.json",
  credentialSecret: process.env.NODE_RED_CREDENTIAL_SECRET,
  uiPort: process.env.PORT || 1880,
  uiHost: "0.0.0.0",
  exportGlobalContextKeys: false,
  diagnostics: {
    enabled: false,
    ui: false,
  },
  runtimeState: {
    enabled: false,
    ui: false,
  },
  editorTheme: {
    projects: {
      enabled: false,
    },
  },
  adminAuth,
};
