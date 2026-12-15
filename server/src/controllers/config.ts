import type { Core } from '@strapi/strapi';

const buildConfig = (strapi: Core.Strapi, hideSensitiveInfo = false) => {
  const pluginConfig = strapi.plugin('vercel-deploy').config;

  const deployHook = pluginConfig('deployHook') as string;
  const apiToken = pluginConfig('apiToken') as string;
  const appFilter = pluginConfig('appFilter') as string;
  const teamFilter = pluginConfig('teamFilter') as string;
  const roles = (pluginConfig('roles') as string[]) || [];

  return {
    // The last path segment of a deploy hook is its secret: anyone holding the
    // full URL can trigger deployments without authenticating.
    deployHook: hideSensitiveInfo && deployHook ? deployHook.replace(/[^/]+\/?$/, '***') : deployHook,
    apiToken: hideSensitiveInfo && apiToken ? `${apiToken.substring(0, 6)}...` : apiToken,
    appFilter,
    teamFilter,
    roles,
  };
};

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  getConfig(ctx) {
    ctx.body = {
      data: buildConfig(strapi, true),
    };
  },
});
