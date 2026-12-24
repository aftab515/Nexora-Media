import IndustryPage from './IndustryPage.tsx';
import type { IndustryId } from './constants';
import { mount, root } from './mount';

// Each industry's own HTML file names its page on the root element.
mount(<IndustryPage id={root.dataset.industry as IndustryId} />);
