import classNames from "classnames/bind";

import type { Color } from "../color";
import styles from "./Button.module.scss";

const cx = classNames.bind(styles);

interface Props {
  shape: "line" | "solid" | "transparent";
  disabled?: boolean;
  color?: Color;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const Button = ({
  shape,
  disabled = false,
  color = "black",
  className,
  children,
  onClick,
}: Props) => {
  return (
    <button
      disabled={disabled}
      type="button"
      className={cx("button", shape, `color-${color}`, className || "")}
      onClick={onClick}
    >
      {children}
    </button>
  );
};