import clsx from "clsx";
import styles from "./Button.module.scss";

function Button({
  primary,
  bordered,
  rounded,
  disabled,
  loading,
  size = "medium",
  children,
  onClick,
  className,
  ...passProp
}) {
  const classNames = {
    [styles.primary]: primary,
    [styles.bordered]: bordered,
    [styles.rounded]: rounded,
    [styles.disabled]: disabled,
    [styles.loading]: loading,
    [styles[size]]: size,
    ...passProp,
  };

  let Component = passProp.href ? "a" : "button";

  return (
    <Component
      {...passProp}
      className={clsx(className, styles.wrapper, classNames)}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}

export default Button;
