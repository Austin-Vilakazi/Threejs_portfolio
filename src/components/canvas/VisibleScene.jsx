import PropTypes from "prop-types";
import { Component, useEffect, useRef, useState } from "react";

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function VisibleScene({ children, className = "w-full h-full", fallback = null }) {
  const container = useRef(null);
  const [active, setActive] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting);
      if (entry.isIntersecting) setVisible(true);
    }, { rootMargin: "100px" });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className={className}>
      {visible && <SceneBoundary fallback={fallback}>{typeof children === "function" ? children(active) : children}</SceneBoundary>}
    </div>
  );
}

SceneBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  fallback: PropTypes.node,
};

VisibleScene.propTypes = {
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]).isRequired,
  className: PropTypes.string,
  fallback: PropTypes.node,
};
