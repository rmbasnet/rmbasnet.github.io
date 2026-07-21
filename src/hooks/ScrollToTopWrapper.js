import useScrollToTop from './useScrollToTop';

export default function ScrollToTopWrapper({ children }) {
  useScrollToTop();
  return children;
}