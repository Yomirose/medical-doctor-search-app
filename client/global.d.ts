declare module "react-loading-overlay" {
  import * as React from "react";

  interface LoadingOverlayProps {
    active: boolean;
    spinner?: boolean | React.ReactNode;
    text?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    styles?: any;
  }

  const LoadingOverlay: React.FC<LoadingOverlayProps>;

  export default LoadingOverlay;
}