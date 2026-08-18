import { Style, TextInput } from '@makeswift/runtime/controls';

import { WelcomeBanner } from '~/components/demo/welcome-banner';
import { runtime } from '~/lib/makeswift/runtime';

runtime.registerComponent(WelcomeBanner, {
  type: 'demo-welcome-banner',
  label: 'Demo / Welcome Banner',
  icon: 'layout',
  props: {
    className: Style(),
    title: TextInput({ label: 'Title', defaultValue: 'Welcome to the store' }),
  },
});
