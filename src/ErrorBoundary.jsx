// mostly code from reactjs.org/docs/error-boundaries.html
import { Component } from "react";
import { Link } from "@tanstack/react-router";

// ErrorBoundary Component: Catches JavaScript errors anywhere in their child component tree,
// logs those errors, and displays a fallback UI instead of the component tree that crashed.
class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Uh oh!</h2>
          <p>
            There was an error with this listing. <Link to="/">Click here</Link>{" "}
            to back to the home page.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
