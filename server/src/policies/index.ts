import type { Core } from '@strapi/strapi';

/**
 * Allows the request only when the admin user holds one of the roles listed in
 * the plugin's `roles` config. An empty or missing `roles` list allows every
 * authenticated admin, which keeps the previous behaviour for existing setups.
 */
const checkConfigRoles = (policyContext, _config, { strapi }: { strapi: Core.Strapi }) => {
  const configRoles = (strapi.plugin('vercel-deploy').config('roles') as string[]) || [];
  if (configRoles.length === 0) {
    return true;
  }

  const userRoles: { code: string }[] = policyContext.state.user?.roles ?? [];
  return userRoles.some((role) => configRoles.includes(role.code));
};

export default {
  checkConfigRoles,
};
