import { defineConfig } from 'wxt';
import { copyFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
// Relative imports: the config loads outside Vite, so the `@/` alias isn't set up yet.
import { withOptionalHostAccess } from './entrypoints/utils/optionalAccess.ts';
import { RUNTIME_CONTENT_SCRIPT_MATCHES } from './entrypoints/utils/runtimeContentScripts.ts';

export default defineConfig({
  outDir: "dist",
  modules: ['@wxt-dev/module-react'],
  // GPL-3.0 requires the license text to travel with every copy. The repo-root
  // LICENSE is the only one in git: the hooks below copy it into the extension
  // output, and briefly into this folder so the sources zip stores it as
  // LICENSE (a '../LICENSE' entry would climb out of the archive).
  zip: {
    name: 'LootDrop',
    includeSources: ['LICENSE'],
  },
  alias: {
    '@': '.',
  },
  // Vite 7.2+ drops license comments when it minifies; keep them inline (as
  // earlier builds did) so the bundles still carry React's MIT notices.
  vite: () => ({
    esbuild: { legalComments: 'inline' },
    plugins: [{
      // React DOM's `dangerouslySetInnerHTML` support assigns innerHTML, which
      // addons.mozilla.org's linter flags. No component uses that prop, so the
      // assignment becomes a plain-text one and the warning goes away.
      // generateBundle: after minification, so the pattern is the minified one.
      generateBundle: (_: unknown, bundle: Record<string, { type: string; code?: string }>) => {
        for (const file of Object.values(bundle)) {
          if (file.type === 'chunk' && file.code) {
            file.code = file.code.replace(/(\b\w+)\.innerHTML=(\w+)\}\}/g, '$1.textContent=$2}}');
          }
        }
      },
      apply: 'build' as const,
      enforce: 'post' as const,
      name: 'no-react-innerhtml',
    }],
  }),
  manifest: {
    // Text lives in public/_locales/<locale>/messages.json (English is the
    // fallback); entrypoints/tests/localeParity.test.ts checks every locale,
    // including the name's 45-character limit on addons.mozilla.org.
    default_locale: 'en',
    name: '__MSG_extName__',
    description: '__MSG_extDescription__',
    permissions: ['storage', "tabs", "scripting", "alarms", "declarativeNetRequestWithHostAccess"],
    // Only the hosts 2.6.1 shipped with: Chrome disables an extension on update
    // until the user approves any new install-time host. Every other host is
    // optional, requested from the popup (see entrypoints/utils/optionalAccess.ts).
    host_permissions: [
      'https://store.steampowered.com/*',
      "https://store-site-backend-static-ipv4.ak.epicgames.com/*",
      "https://freetokeep.gg/*"
    ],
    browser_specific_settings: {
      gecko: {
        id: '{d026a813-11a2-45e0-93cf-3a1122b110d7}',
        // declarativeNetRequestWithHostAccess needs Firefox 113; the
        // data_collection_permissions key needs 140.
        strict_min_version: '140.0',
        // Nothing the extension handles leaves the browser for a developer's server.
        // WXT's types don't know the key yet, hence the spread.
        ...({ data_collection_permissions: { required: ['none'] } } as object),
      },
      // Firefox for Android learned that key in 142, later than desktop's 140.
      ...({ gecko_android: { strict_min_version: '142.0' } } as object),
    },
  },
  hooks: {
    'zip:sources:start': async (wxt) => {
      await copyFile(join(wxt.config.root, '..', 'LICENSE'), join(wxt.config.root, 'LICENSE'));
    },
    'zip:sources:done': async (wxt) => {
      await rm(join(wxt.config.root, 'LICENSE'), { force: true });
    },
    'build:done': async (wxt) => {
      // In the sources zip (where reviewers rebuild) LICENSE sits in the root;
      // in the repo it is one level up.
      const ownLicense = join(wxt.config.root, 'LICENSE');
      const license = existsSync(ownLicense) ? ownLicense : join(wxt.config.root, '..', 'LICENSE');
      await copyFile(license, join(wxt.config.outDir, 'LICENSE'));
    },
    // WXT adds every runtime content script's matches to host_permissions;
    // those and the optional groups' origins move to the optional list. The
    // hook's contract is to edit the manifest it's handed, hence the assign.
    'build:manifestGenerated': (wxt, manifest) => {
      Object.assign(manifest, withOptionalHostAccess(manifest, wxt.config.manifestVersion, RUNTIME_CONTENT_SCRIPT_MATCHES));
    },
  },
});
