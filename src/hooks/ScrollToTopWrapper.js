import useScrollToTop from './useScrollToTop.js';

export default function ScrollToTopWrapper({ children }) {
  useScrollToTop();
  return children;
}