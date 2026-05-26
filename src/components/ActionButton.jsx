import { Loader2 } from "lucide-react";

export default function ActionButton({
  children,
  icon: Icon,
  busy,
  variant = "primary",
  type = "button",
  ...props
}) {
  const CurrentIcon = busy ? Loader2 : Icon;

  return (
    <button className={`action-button ${variant}`} type={type} disabled={busy || props.disabled} {...props}>
      {CurrentIcon ? <CurrentIcon className={busy ? "spin" : ""} size={18} aria-hidden="true" /> : null}
      <span>{children}</span>
    </button>
  );
}
