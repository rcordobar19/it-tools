import { Key } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.secret-key-generator.title'),
  path: '/secret-key-generator',
  description: translate('tools.secret-key-generator.description'),
  keywords: ['secret_key', 'signing', 'random', 'crypto', 'docker', 'env', 'hex', 'base64', 'base64url'],
  component: () => import('./secret-key-generator.tool.vue'),
  icon: Key,
});
