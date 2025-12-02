// useFooter.js
import { useLocation } from 'react-router-dom';

const useFooter = (excludedPaths) => {
  const location = useLocation();

  // Check if the current path is in the excludedPaths array
  const shouldDisplayFooter = !excludedPaths.includes(location.pathname);

  return shouldDisplayFooter;
};

export default useFooter;
