import ServicePage from './ServicePage.tsx';
import type { ServiceId } from './constants';
import { mount, root } from './mount';

// Each service's own HTML file names its page on the root element.
mount(<ServicePage id={root.dataset.service as ServiceId} />);
