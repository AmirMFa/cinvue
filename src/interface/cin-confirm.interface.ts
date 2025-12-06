export interface IPropsConfirm {
  acceptLabel: string;
  cancelLabel: string;
  target: () => void;
  targetFun?: () => void;
  header: string;
  message: string;
  accept: {
    severity: "warn" | "error" | "secondary" | "info" | "success" | "contrast" | undefined;
    summary: string;
    detail: string;
  };
  reject: {
    severity: "warn" | "error" | "secondary" | "info" | "success" | "contrast" | undefined;
    summary: string;
    detail: string;
  };
}
