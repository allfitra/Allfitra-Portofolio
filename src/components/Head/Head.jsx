import { Helmet } from 'react-helmet-async';

const DEFAULT_TITLE = 'Alfitra Fadjri, Software Engineer';

export const Head = ({ title }) => (
  <Helmet>
    <title>{title ? `${title} | Alfitra Fadjri` : DEFAULT_TITLE}</title>
  </Helmet>
);
